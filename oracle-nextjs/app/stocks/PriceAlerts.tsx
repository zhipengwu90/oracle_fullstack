"use client";

import { useEffect, useState } from "react";
import { csrfHeaders } from "../lib/csrf";
import { TIME_ZONE, errorMessage, money, type Market } from "./shared";

// "Tell me when this goes below/above $X", shown in a stock's chart view.
// The server's check_price_alerts job (cron) sends the push through ntfy to
// the topic of whoever set the alert (each user sets up their own phone
// below); an alert fires once, then waits until it's turned back on here.

type Direction = "below" | "above";

// One row of GET /api/stocks/alerts/. Decimals arrive as strings.
type Alert = {
  id: number;
  symbol: string;
  direction: Direction;
  target: string;
  active: boolean;
  triggered_at: string | null;
  triggered_price: string | null;
};

const inputClass =
  "w-full rounded-md border border-foreground/20 bg-background px-3 py-2 text-sm focus:border-accent focus:outline-none";

// Long and random: anyone who knows a topic can read it.
function newTopic() {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return "stocks-" + Array.from(bytes, (b) => (b % 36).toString(36)).join("");
}

// Where this user's alerts go. Each login has its own topic, so alerts only
// reach the phone of the person who set them.
function PhoneSetup({ onError }: { onError: (message: string | null) => void }) {
  const [saved, setSaved] = useState<string | null | undefined>(undefined); // undefined while loading
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/stocks/notify/", { signal: controller.signal, cache: "no-store" })
      .then(async (res) => {
        if (!res.ok) throw new Error(await errorMessage(res));
        const { ntfy_topic } = await res.json();
        setSaved(ntfy_topic);
        if (!ntfy_topic) setDraft(newTopic());
      })
      .catch((e) => {
        if (!controller.signal.aborted) onError(e instanceof Error ? e.message : String(e));
      });
    return () => controller.abort();
  }, [onError]);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    onError(null);
    const res = await fetch("/api/stocks/notify/", {
      method: "PUT",
      headers: csrfHeaders(),
      body: JSON.stringify({ ntfy_topic: draft.trim() }),
    });
    if (!res.ok) return onError(await errorMessage(res));
    setSaved((await res.json()).ntfy_topic);
    setEditing(false);
  }

  if (saved === undefined) return null;

  if (saved && !editing) {
    return (
      <p className="mb-3 text-xs text-foreground/50">
        Your alerts go to your ntfy topic <code className="break-all text-foreground/70">{saved}</code> ·{" "}
        <button
          type="button"
          onClick={() => {
            setDraft(saved);
            setEditing(true);
          }}
          className="hover:text-foreground"
        >
          Change
        </button>
      </p>
    );
  }

  return (
    <form onSubmit={save} className="mb-4 rounded-md border border-accent/40 bg-accent/5 p-3 text-sm">
      <p className="mb-2 font-medium">{saved ? "Change your phone's topic" : "Set up your phone first"}</p>
      <ol className="mb-3 list-decimal space-y-1 pl-5 text-xs text-foreground/70">
        <li>Install the free ntfy app (App Store or Google Play).</li>
        <li>
          In the app tap <b>+</b> and subscribe to the topic below, or{" "}
          <a
            href={`https://ntfy.sh/${draft.trim()}`}
            target="_blank"
            rel="noreferrer"
            className="text-accent underline"
          >
            open it in ntfy
          </a>
          .
        </li>
        <li>Save it here. Only your alerts go to it; each person uses their own.</li>
      </ol>
      <div className="flex gap-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          aria-label="Your ntfy topic"
          spellCheck={false}
          autoCapitalize="off"
          className={`min-w-0 flex-1 font-mono ${inputClass}`}
        />
        <button
          type="button"
          onClick={() => navigator.clipboard?.writeText(draft.trim())}
          className="shrink-0 rounded-md border border-foreground/20 px-3 text-xs text-foreground/70 hover:text-foreground"
        >
          Copy
        </button>
        <button
          type="submit"
          className="shrink-0 rounded-md bg-foreground px-4 py-2 font-medium text-background hover:opacity-80"
        >
          Save
        </button>
      </div>
      {saved && (
        <button
          type="button"
          onClick={() => setEditing(false)}
          className="mt-2 text-xs text-foreground/50 hover:text-foreground"
        >
          Cancel
        </button>
      )}
    </form>
  );
}

function firedAt(iso: string) {
  return new Date(iso).toLocaleString("en-US", {
    timeZone: TIME_ZONE,
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function PriceAlerts({
  symbol,
  market,
  currency,
  price,
}: {
  symbol: string;
  market: Market;
  currency: string | null;
  price: number | null;
}) {
  const [alerts, setAlerts] = useState<Alert[] | null>(null);
  const [direction, setDirection] = useState<Direction>("below");
  const [target, setTarget] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [testNote, setTestNote] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/stocks/alerts/?${new URLSearchParams({ symbol })}`, { signal: controller.signal, cache: "no-store" })
      .then(async (res) => {
        if (!res.ok) throw new Error(await errorMessage(res));
        setAlerts(await res.json());
      })
      .catch((e) => {
        if (!controller.signal.aborted) setError(e instanceof Error ? e.message : String(e));
      });
    return () => controller.abort();
  }, [symbol]);

  async function request(url: string, init: RequestInit) {
    setError(null);
    const res = await fetch(url, { ...init, headers: csrfHeaders() });
    if (!res.ok && res.status !== 404) throw new Error(await errorMessage(res));
    return res;
  }

  async function add(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await request("/api/stocks/alerts/", {
        method: "POST",
        body: JSON.stringify({ symbol, market, direction, target }),
      });
      const created: Alert = await res.json();
      setAlerts((prev) => [created, ...(prev ?? [])]);
      setTarget("");
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setSaving(false);
    }
  }

  async function setActive(alert: Alert, active: boolean) {
    try {
      const res = await request(`/api/stocks/alerts/${alert.id}/`, {
        method: "PATCH",
        body: JSON.stringify({ active }),
      });
      const updated: Alert = await res.json();
      setAlerts((prev) => prev?.map((a) => (a.id === alert.id ? updated : a)) ?? null);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  }

  async function remove(alert: Alert) {
    try {
      await request(`/api/stocks/alerts/${alert.id}/`, { method: "DELETE" });
      setAlerts((prev) => prev?.filter((a) => a.id !== alert.id) ?? null);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  }

  async function sendTest() {
    setTestNote("Sending…");
    try {
      await request("/api/stocks/alerts/test/", { method: "POST" });
      setTestNote("Sent - check your phone.");
    } catch (e) {
      setTestNote(null);
      setError(e instanceof Error ? e.message : String(e));
    }
  }

  // A target on the wrong side of today's price would fire on the next check.
  const t = Number(target);
  const firesNow = price !== null && t > 0 && (direction === "below" ? price <= t : price >= t);

  return (
    <section className="mt-8 border-t border-foreground/10 pt-5">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h3 className="font-bold">Price alerts</h3>
        <button type="button" onClick={sendTest} className="text-xs text-foreground/50 hover:text-foreground">
          {testNote ?? "Send test notification"}
        </button>
      </div>

      <PhoneSetup onError={setError} />

      {/* Phones: the sentence on its own line, then toggle + price + Add in one row that fits. */}
      <form onSubmit={add} className="flex flex-col gap-2 text-sm sm:flex-row sm:items-center">
        <span className="shrink-0 text-foreground/70">Notify me when it goes</span>
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <div
            className="flex shrink-0 rounded-md border border-foreground/20 p-0.5"
            role="group"
            aria-label="Direction"
          >
            {(["below", "above"] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDirection(d)}
                aria-pressed={direction === d}
                className={`rounded px-3 py-1 ${
                  direction === d ? "bg-accent/15 font-medium text-accent" : "text-foreground/70 hover:text-foreground"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
          <input
            type="number"
            inputMode="decimal"
            step="any"
            min="0"
            required
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            placeholder={price !== null ? price.toFixed(2) : "Price"}
            aria-label={`Alert price in ${currency ?? "the listing's currency"}`}
            className={`min-w-0 flex-1 ${inputClass}`}
          />
          <button
            type="submit"
            disabled={saving || !(t > 0)}
            className="shrink-0 rounded-md bg-foreground px-4 py-2 font-medium text-background hover:opacity-80 disabled:opacity-40"
          >
            {saving ? "Adding…" : "Add"}
          </button>
        </div>
      </form>
      {firesNow && (
        <p className="mt-2 text-xs text-amber-600 dark:text-amber-400">
          It&apos;s already {direction} that ({money(price, currency)}), so this will notify you on the next check.
        </p>
      )}
      {error && <p className="mt-2 text-sm text-red-600 dark:text-red-400">{error}</p>}

      {alerts && alerts.length > 0 && (
        <ul className="mt-4 divide-y divide-foreground/10 rounded-md bg-foreground/5 text-sm tabular-nums">
          {alerts.map((a) => (
            <li key={a.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 px-3 py-2">
              <span className="flex-1">
                <span className={a.active ? "" : "text-foreground/50"}>
                  {a.direction === "below" ? "Below" : "Above"} {money(Number(a.target), currency)}
                </span>
                {a.triggered_at && a.triggered_price && (
                  <span className="ml-2 text-xs text-foreground/50">
                    fired {firedAt(a.triggered_at)} at {money(Number(a.triggered_price), currency)}
                  </span>
                )}
                {!a.active && !a.triggered_at && <span className="ml-2 text-xs text-foreground/50">off</span>}
              </span>
              <button
                type="button"
                onClick={() => setActive(a, !a.active)}
                className="text-xs text-foreground/60 hover:text-foreground"
              >
                {a.active ? "Turn off" : "Turn on again"}
              </button>
              <button
                type="button"
                onClick={() => remove(a)}
                aria-label={`Delete the alert ${a.direction} ${a.target}`}
                className="rounded p-1 text-foreground/40 hover:text-red-600"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-2 text-xs text-foreground/50">
        Checked every few minutes on weekdays. Each alert notifies you once, then switches off.
      </p>
    </section>
  );
}
