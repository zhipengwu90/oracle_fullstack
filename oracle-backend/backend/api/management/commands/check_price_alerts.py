from django.core.management.base import BaseCommand

from api.price_alerts import check_alerts


class Command(BaseCommand):
    help = (
        "Check active stock price alerts and send an ntfy push for each one "
        "that's been reached. Meant to run from cron on the production host, "
        "e.g. every 5 minutes on weekdays:\n"
        "  */5 * * * 1-5 cd $HOME/apps/oracle_instance && docker compose exec -T backend python manage.py check_price_alerts"
    )

    def handle(self, *args, **options):
        result = check_alerts()
        for alert in result["fired"]:
            self.stdout.write(f"fired {alert.symbol} {alert.direction} {alert.target} at {alert.triggered_price}")
        for error in result["errors"]:
            self.stderr.write(error)
        self.stdout.write(f"checked {result['checked']}, fired {len(result['fired'])}")
