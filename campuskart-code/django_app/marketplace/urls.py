from django.urls import path

from . import views


urlpatterns = [
    path("", views.home, name="home"),
    path("login/", views.login_view, name="login"),
    path("register/", views.register_view, name="register"),
    path("products/", views.products, name="products"),
    path("product/", views.product_details, name="product_details"),
    path("sell/", views.add_product, name="add_product"),
    path("dashboard/", views.dashboard, name="dashboard"),
    path("emergency/", views.emergency, name="emergency"),
    path("contact/", views.contact, name="contact"),
]
