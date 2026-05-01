"""ASGI config for the CampusKart project."""
import os

from django.core.asgi import get_asgi_application

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "campuskart.settings")

application = get_asgi_application()
