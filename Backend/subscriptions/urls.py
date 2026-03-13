from django.urls import path
from .views import (
    plan_list_view,
    my_subscription_view,
    subscribe_view,
)

urlpatterns = [
    path("plans/", plan_list_view),
    path("my-subscription/", my_subscription_view),
    path("subscribe/", subscribe_view),
]