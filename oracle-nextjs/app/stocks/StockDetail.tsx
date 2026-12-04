"use client";

import { useEffect, useId, useRef, useState } from "react";
import PriceAlerts from "./PriceAlerts";
import { Badge, TIME_ZONE, errorMessage, money, signed, type AssetType, type Market, type Quote } from "./shared";

// A stock's price chart with 1D ... ALL ranges, opened by clicking a stock
// on either tab. Drag (or hover) across the chart to read past prices.

type RangeKey = "1d" | "1w" | "1m" | "3m" | "6m" | "ytd" | "1y" | "all";

// As GET /api/stocks/chart/ returns it.
type Chart = {
  symbol: string;
  currency: string | null;
  range: RangeKey;
  baseline: number | null; // previous close for 1D, else the first point
  points: [number, number][]; // [unix seconds, close]
};

const RANGES: { key: RangeKey; label: string; period: string }[] = [
  { key: "1d", label: "1D", period: "past day" },
  { key: "1w", label: "1W", period: "past week" },
  { key: "1m", label: "1M", period: "past month" },
  { key: "3m", label: "3M", period: "past 3 months" },
  { key: "6m", label: "6M", period: "past 6 months" },
  { key: "ytd", label: "YTD", period: "year to date" },
  { key: "1y", label: "1Y", period: "past year" },
  { key: "all", label: "ALL", period: "all time" },
];

const INTRADAY = new Set<RangeKey>(["1d", "1w", "1m"]);
const REFRESH_1D_MS = 60_000; // the backend caches charts for a minute

// Chart drawing box (SVG units; stretched to the container's width).
const W = 600;
const H = 260;
const PAD_Y = 12;

function pointTime(unixSeconds: number, range: RangeKey) {
  return new Date(unixSeconds * 1000).toLocaleString("en-US", {
    timeZone: TIME_ZONE,
    ...(INTRADAY.has(range)
      ? {
          month: "short",
          day: "numeric",
          hour: "numeric",
          minute: "2-digit",
          timeZoneName: "short",
        }
      : { month: "short", day: "numeric", year: "numeric" }),
  });
}

const dayOf = (unixSeconds: number) =>
  new Date(unixSeconds * 1000).toLocaleDateString("en-CA", { timeZone: TIME_ZONE });

// Purchases whose date falls inside the chart, grouped by the point they land on.
function purchaseMarks(points: [number, number][], purchases: ChartPurchase[]) {
  if (!points.length) return [];
  const days = points.map((p) => dayOf(p[0]));
  const marks = new Map<number, ChartPurchase[]>();
  for (const p of purchases) {
    if (p.date < days[0] || p.date > days[days.length - 1]) continue;
    const index = days.findIndex((d) => d >= p.date);
    if (index < 0) continue;
    marks.set(index, [...(marks.get(index) ?? []), p]);
  }
  return [...marks].map(([index, buys]) => ({ index, buys }));
}

export type DetailStock = {
  symbol: string;
  name: string | null;
  market: Market;
  assetType: AssetType;
  quote: Quote | null;
};

// A purchase to mark on the chart (on its date, when that's in the range shown).
// price is what the user entered, so it's drawn as is even when it doesn't match the market that day.
export type ChartPurchase = { date: string; price: number; label: string }; // date is YYYY-MM-DD
type PurchaseMark = { index: number; buys: ChartPurchase[] };

export default function StockDetail({
  stock,
  purchases = [],
  avgCost = null,
  children,
  onClose,
}: {
  stock: DetailStock;
  purchases?: ChartPurchase[];
  avgCost?: number | null; // the user's average cost per share, drawn as a line
  children?: React.ReactNode; // extra sections under the stats, e.g. the user's position
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [range, setRange] = useState<RangeKey>("1d");
  const [chart, setChart] = useState<Chart | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hover, setHover] = useState<number | null>(null); // index into chart.points

  // Open as a modal: Escape and the backdrop close it, and the page behind can't scroll.
  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
      dialog?.close();
    };
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    async function load(showSpinner: boolean) {
      if (showSpinner) setLoading(true);
      try {
        const params = new URLSearchParams({ symbol: stock.symbol, range });
        const res = await fetch(`/api/stocks/chart/?${params}`, {
          signal: controller.signal,
          cache: "no-store",
        });
        if (!res.ok) throw new Error(await errorMessage(res));
        setChart(await res.json());
        setError(null);
      } catch (e) {
        if (controller.signal.aborted) return;
        setError(e instanceof Error ? e.message : String(e));
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    load(true);
    // Keep today's chart moving while it's open.
    const timer =
      range === "1d"
        ? setInterval(() => {
            if (document.visibilityState === "visible") load(false);
          }, REFRESH_1D_MS)
        : undefined;
    return () => {
      controller.abort();
      clearInterval(timer);
    };
  }, [stock.symbol, range]);

  const q = stock.quote;
  const shown = chart && chart.range === range ? chart : null;
  const points = shown?.points ?? [];
  const currency = q?.currency ?? shown?.currency ?? null;
  const baseline = shown?.baseline ?? null;
  const hovered = hover !== null && points[hover] ? points[hover] : null;
  // The live quote is fresher than the chart's last point (15s vs 60s cache).
  const latest = q?.price ?? points.at(-1)?.[1] ?? null;
  const price = hovered ? hovered[1] : latest;
  const change = price !== null && baseline ? price - baseline : null;
  const changePct = change !== null && baseline ? (change / baseline) * 100 : null;
  const up = (change ?? 0) >= 0;
  const period = RANGES.find((r) => r.key === range)!.period;
  const marks = purchaseMarks(points, purchases);
  const hoveredBuys = hover === null ? null : marks.find((m) => m.index === hover)?.buys.map((b) => b.label);

  return (
    <dialog
      ref={dialogRef}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose(); // a click on the backdrop
      }}
      aria-labelledby="stock-detail-title"
      className="m-0 h-dvh max-h-none w-full max-w-none bg-background p-0 text-foreground backdrop:bg-black/60 sm:m-auto sm:h-auto sm:max-h-[90dvh] sm:max-w-2xl sm:rounded-xl sm:border sm:border-foreground/10 sm:shadow-2xl"
    >
      <div className="flex h-full flex-col overflow-y-auto px-5 pt-4 pb-8 sm:px-6">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-foreground/10 text-xl hover:bg-foreground/15"
          >
            ‹
          </button>
          <div className="min-w-0 text-center">
            <h2 id="stock-detail-title" className="flex items-center justify-center gap-2 font-bold">
              {stock.symbol}
              <span className="text-xs font-normal" title={stock.market === "CA" ? "Canada" : "US"}>
                {stock.market === "CA" ? "🇨🇦" : "🇺🇸"}
              </span>
            </h2>
            <p className="truncate text-xs text-foreground/60">{q?.name ?? stock.name}</p>
          </div>
          <Badge tone={stock.assetType === "etf" ? "accent" : "muted"}>{stock.assetType}</Badge>
        </div>

        <div className="mt-6 tabular-nums">
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-extrabold tracking-tight sm:text-5xl">{money(price, currency)}</span>
            {currency && <span className="text-lg font-semibold text-foreground/50">{currency}</span>}
          </div>
          <div
            className={`mt-1 min-h-6 font-medium ${change === null ? "text-foreground/50" : up ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}`}
          >
            {change !== null && changePct !== null ? (
              <>
                {signed(change)} ({signed(changePct)}%){" "}
                <span className="font-normal">{hovered ? pointTime(hovered[0], range) : period}</span>
              </>
            ) : (
              " "
            )}
          </div>
          {/* Space is kept so the chart doesn't jump when scrubbing onto a purchase. */}
          {purchases.length > 0 && <div className="min-h-5 text-sm text-foreground/70">{hoveredBuys?.join(" · ")}</div>}
        </div>

        <div className="relative mt-4">
          {error ? (
            <div className="flex h-64 items-center justify-center text-sm text-red-600 dark:text-red-400">{error}</div>
          ) : points.length < 2 ? (
            <div className="flex h-64 items-center justify-center text-sm text-foreground/50">
              {loading ? "Loading chart…" : "No price history for this range."}
            </div>
          ) : (
            <PriceChart
              points={points}
              baseline={baseline}
              up={up}
              hover={hover}
              onHover={setHover}
              marks={marks}
              avg={avgCost === null ? null : { price: avgCost, label: `Avg ${money(avgCost, currency)}` }}
            />
          )}
          {loading && points.length >= 2 && (
            <span className="absolute top-0 right-0 text-xs text-foreground/40">Loading…</span>
          )}
        </div>

        <div className="mt-4 flex justify-between gap-1" role="group" aria-label="Chart range">
          {RANGES.map((r) => (
            <button
              key={r.key}
              type="button"
              onClick={() => {
                setRange(r.key);
                setHover(null);
              }}
              aria-pressed={range === r.key}
              className={`rounded-full px-2.5 py-1.5 text-sm font-semibold sm:px-3.5 ${
                range === r.key ? "bg-foreground/15 text-foreground" : "text-foreground/50 hover:text-foreground"
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        {q && (
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-foreground/10 pt-5 text-sm tabular-nums">
            <Stat label="Day low" value={money(q.day_low, currency)} />
            <Stat label="Day high" value={money(q.day_high, currency)} />
            <Stat label="52-week low" value={money(q.year_low, currency)} />
            <Stat label="52-week high" value={money(q.year_high, currency)} />
            {range === "1d" && baseline !== null && <Stat label="Previous close" value={money(baseline, currency)} />}
            {q.exchange_name && <Stat label="Exchange" value={q.exchange_name} />}
          </dl>
        )}
        <PriceAlerts symbol={stock.symbol} market={stock.market} currency={currency} price={latest} />
        {children}
      </div>
    </dialog>
  );
}

export function Stat({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex justify-between gap-2">
      <dt className="text-foreground/50">{label}</dt>
      <dd className="text-right font-medium">{value}</dd>
    </div>
  );
}

function PriceChart({
  points,
  baseline,
  up,
  hover,
  onHover,
  marks,
  avg,
}: {
  points: [number, number][];
  baseline: number | null;
  up: boolean;
  hover: number | null;
  onHover: (index: number | null) => void;
  marks: PurchaseMark[];
  avg: { price: number; label: string } | null;
}) {
  const id = useId();
  const boxRef = useRef<HTMLDivElement>(null);

  // Buy prices count toward the scale so a marker never falls off the chart.
  // Buy prices and the average cost count toward the scale too, so they're always on the chart.
  const values = [
    ...points.map((p) => p[1]),
    ...marks.flatMap((m) => m.buys.map((b) => b.price)),
    ...(avg ? [avg.price] : []),
  ];
  let min = Math.min(...values, baseline ?? Infinity);
  let max = Math.max(...values, baseline ?? -Infinity);
  if (max === min) {
    max += 1;
    min -= 1;
  }
  // Points are spaced evenly by index, so overnight and weekend gaps don't leave flat stretches.
  const x = (i: number) => (i / (points.length - 1)) * W;
  const y = (v: number) => PAD_Y + (1 - (v - min) / (max - min)) * (H - 2 * PAD_Y);
  const line = points.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(2)},${y(p[1]).toFixed(2)}`).join("");
  const area = `${line}L${W},${H}L0,${H}Z`;

  function indexAt(clientX: number) {
    const box = boxRef.current!.getBoundingClientRect();
    const frac = Math.min(1, Math.max(0, (clientX - box.left) / box.width));
    return Math.round(frac * (points.length - 1));
  }

  const color = up ? "text-emerald-500" : "text-red-500";
  const hoverPoint = hover !== null ? points[hover] : null;
  const markIndex = hoverPoint ? hover! : points.length - 1;

  return (
    <div
      ref={boxRef}
      className={`relative h-64 touch-pan-y select-none sm:h-72 ${color}`}
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse") e.currentTarget.setPointerCapture(e.pointerId);
        onHover(indexAt(e.clientX));
      }}
      onPointerMove={(e) => {
        // A finger only scrubs while down; a mouse scrubs on hover.
        if (e.pointerType === "mouse" || e.buttons) onHover(indexAt(e.clientX));
      }}
      onPointerUp={(e) => {
        if (e.pointerType !== "mouse") onHover(null);
      }}
      onPointerCancel={() => onHover(null)}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") onHover(null);
      }}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          {/* Dotted fill under the line that fades out toward the bottom. */}
          <pattern id={`${id}-dots`} width="6" height="6" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="0.9" fill="currentColor" />
          </pattern>
          <linearGradient id={`${id}-fade`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="white" stopOpacity="0.55" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <mask id={`${id}-mask`}>
            <rect width={W} height={H} fill={`url(#${id}-fade)`} />
          </mask>
        </defs>
        <path d={area} fill={`url(#${id}-dots)`} mask={`url(#${id}-mask)`} />
        {baseline !== null && (
          <line
            x1="0"
            x2={W}
            y1={y(baseline)}
            y2={y(baseline)}
            className="stroke-foreground/40"
            strokeWidth="1.5"
            strokeDasharray="2 6"
            vectorEffect="non-scaling-stroke"
          />
        )}
        {avg && (
          <line
            x1="0"
            x2={W}
            y1={y(avg.price)}
            y2={y(avg.price)}
            className="stroke-accent"
            strokeWidth="1.5"
            strokeDasharray="6 4"
            vectorEffect="non-scaling-stroke"
          />
        )}
        <path
          d={line}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {hoverPoint && (
        <div
          className="pointer-events-none absolute top-0 bottom-0 w-px bg-foreground/40"
          style={{ left: `${(x(hover!) / W) * 100}%` }}
        />
      )}
      {/* Purchases: at the price paid, on the first point on or after the day bought. A dotted
          line joins each to the market price there, so a mistyped or odd price stands out. */}
      {marks.flatMap(({ index, buys }) =>
        buys.map((b, k) => {
          const left = `${(x(index) / W) * 100}%`;
          const market = (y(points[index][1]) / H) * 100;
          const paid = (y(b.price) / H) * 100;
          return (
            <span key={`${index}-${k}`}>
              <span
                className="pointer-events-none absolute w-0 border-l border-dotted border-foreground/50"
                style={{ left, top: `${Math.min(market, paid)}%`, height: `${Math.abs(market - paid)}%` }}
              />
              <span
                title={b.label}
                className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background bg-accent shadow"
                style={{ left, top: `${paid}%` }}
              />
            </span>
          );
        }),
      )}
      {/* Average cost: above the line = in profit, below = at a loss. */}
      {avg && (
        <span
          className="pointer-events-none absolute left-0 -translate-y-1/2 rounded bg-accent px-1.5 py-0.5 text-[11px] font-semibold text-background tabular-nums"
          style={{ top: `${(y(avg.price) / H) * 100}%` }}
        >
          {avg.label}
        </span>
      )}
      {/* Marks the point being read, or the latest price when not scrubbing. */}
      <div
        className="pointer-events-none absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background bg-current"
        style={{
          left: `${(x(markIndex) / W) * 100}%`,
          top: `${(y(points[markIndex][1]) / H) * 100}%`,
        }}
      />
    </div>
  );
}
