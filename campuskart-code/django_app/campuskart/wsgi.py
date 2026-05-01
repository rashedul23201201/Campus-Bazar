"""WSGI config for the CampusKart project."""
import os

from django.core.wsgi import get_wsgi_application

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "campuskart.settings")

application = get_wsgi_application()
