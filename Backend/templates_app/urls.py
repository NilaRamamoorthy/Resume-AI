from django.urls import path
from .views import TemplateListView
from .views import (
    get_cart,
    add_to_cart,
    remove_from_cart,
    checkout_cart,
    get_purchased_templates,
)

urlpatterns = [
    path("", TemplateListView.as_view()),
    path("cart/", get_cart),
    path("cart/add/", add_to_cart),
    path("cart/remove/<int:item_id>/", remove_from_cart),
    path("cart/checkout/", checkout_cart),
    path("purchased/", get_purchased_templates),
]