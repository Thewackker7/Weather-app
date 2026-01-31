
import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "weather_bck.settings")
django.setup()

from api.models import SearchHistory

last = SearchHistory.objects.last()
if last:
    print(f"FOUND: {last.city} - {last.temperature} - {last.timestamp}")
else:
    print("NOT FOUND")
