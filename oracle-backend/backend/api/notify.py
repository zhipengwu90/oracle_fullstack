"""
Push notifications through ntfy (https://ntfy.sh): a plain HTTP POST to
NTFY_SERVER/<topic>, which the ntfy phone app shows as a notification.
Each user has their own topic (StockNotify), so a push only reaches the
phones subscribed to that user's topic.
"""
import re
import urllib.request

from django.conf import settings

TIMEOUT = 10  # seconds

# ntfy allows letters, digits, - and _. The minimum length keeps it hard to guess,
# since anyone who knows a topic can read it.
TOPIC_RE = re.compile(r"^[A-Za-z0-9_-]{12,64}$")


class NotConfigured(Exception):
    """The user hasn't set an ntfy topic."""


def topic_for(user):
    from .models import StockNotify  # avoid a circular import at module load

    row = StockNotify.objects.filter(user=user).first()
    return row.ntfy_topic if row else None


def _header(value):
    # HTTP headers are latin-1; keep titles plain so a symbol name can't break the request.
    return value.encode("latin-1", "replace").decode("latin-1")


def send(topic, title, message, tags=(), click=None, priority=None):
    """Send one notification to `topic`. Raises NotConfigured, or OSError if ntfy can't be reached."""
    if not topic:
        raise NotConfigured("Set up your phone under Price alerts first.")
    headers = {"Title": _header(title)}
    if tags:
        headers["Tags"] = ",".join(tags)
    if click:
        headers["Click"] = click
    if priority:
        headers["Priority"] = str(priority)
    if settings.NTFY_TOKEN:
        headers["Authorization"] = f"Bearer {settings.NTFY_TOKEN}"
    req = urllib.request.Request(
        f"{settings.NTFY_SERVER.rstrip('/')}/{topic}",
        data=message.encode("utf-8"),
        headers=headers,
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=TIMEOUT) as res:
        res.read()
