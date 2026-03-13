from django.urls import path
from . import views

urlpatterns = [
    path("webpage-to-pdf/", views.webpage_to_pdf, name="webpage_to_pdf"),
    path("webpage-to-image/", views.webpage_to_image, name="webpage_to_image"),
    path("screenshot/", views.website_screenshot, name="website_screenshot"),
]
