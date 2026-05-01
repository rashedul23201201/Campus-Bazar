"""
View functions for the CampusKart marketplace.

This is a frontend scaffold — replace the static template renders below with
real querysets, forms, and authentication once your models are ready.
"""
from django.shortcuts import render


def home(request):
    return render(request, "marketplace/home.html", {"active_page": "home"})


def login_view(request):
    return render(request, "marketplace/login.html", {"active_page": "login"})


def register_view(request):
    return render(request, "marketplace/register.html", {"active_page": "register"})


def products(request):
    return render(request, "marketplace/products.html", {"active_page": "products"})


def product_details(request):
    """Product details page. Reads `?id=<n>` from the query string client-side."""
    return render(
        request,
        "marketplace/product_details.html",
        {"active_page": "products"},
    )


def add_product(request):
    return render(request, "marketplace/add_product.html", {"active_page": "add_product"})


def dashboard(request):
    return render(request, "marketplace/dashboard.html", {"active_page": "dashboard"})


def emergency(request):
    return render(request, "marketplace/emergency.html", {"active_page": "emergency"})


def contact(request):
    return render(request, "marketplace/contact.html", {"active_page": "contact"})
