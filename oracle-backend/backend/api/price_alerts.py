"""
Checks active price alerts against live quotes and pushes the ones that
fired. Run by manage.py check_price_alerts (cron); kept here so it's testable.
"""
from decimal import Decimal

from django.conf import settings
from django.utils import timezone

from . import notify, stock_quotes
from .models import StockAlert, StockNotify


def _money(value, currency):
    return f"{value:,.2f} {currency or ''}".strip()


def check_alerts():
    """
    Fire every active alert whose price has been reached. Returns
    {"checked": n, "fired": [alert, ...], "errors": [str, ...]}.
    An alert is switched off only after its notification went out, so a
    failed send is retried on the next run.
    """
    alerts = list(StockAlert.objects.filter(active=True).select_related('user'))
    # Each alert goes only to its owner's own topic.
    topics = dict(StockNotify.objects.filter(user__in={a.user_id for a in alerts}).values_list('user_id', 'ntfy_topic'))
    quotes = stock_quotes.get_quotes([a.symbol for a in alerts])
    fired, errors = [], []
    for alert in alerts:
        quote = quotes.get(alert.symbol)
        if not quote or "error" in quote or quote.get("price") is None:
            errors.append(f"{alert.symbol}: no price ({(quote or {}).get('error', 'unknown symbol')})")
            continue
        price = Decimal(str(quote["price"]))
        if not alert.is_hit(price):
            continue
        topic = topics.get(alert.user_id)
        if not topic:
            # Never fall back to anyone else's phone; it waits until they set one up.
            errors.append(f"{alert.user.username} {alert.symbol}: reached, but they haven't set up a phone")
            continue
        currency = quote.get("currency")
        word = "fell to" if alert.direction == StockAlert.BELOW else "rose to"
        try:
            notify.send(
                topic,
                title=f"{alert.symbol} {word} {_money(price, currency)}",
                message=(
                    f"{alert.name or alert.symbol} is now {_money(price, currency)}, "
                    f"{alert.direction} your alert at {_money(alert.target, currency)}."
                ),
                tags=["chart_with_downwards_trend" if alert.direction == StockAlert.BELOW else "chart_with_upwards_trend"],
                click=f"{settings.SITE_URL.rstrip('/')}/stocks",
                priority=4,
            )
        except (notify.NotConfigured, OSError) as exc:
            errors.append(f"{alert.user.username} {alert.symbol}: couldn't send ({exc})")
            continue
        alert.active = False
        alert.triggered_at = timezone.now()
        alert.triggered_price = price
        alert.save(update_fields=["active", "triggered_at", "triggered_price"])
        fired.append(alert)
    return {"checked": len(alerts), "fired": fired, "errors": errors}
