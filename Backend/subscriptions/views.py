from django.utils import timezone
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework import status

from .models import Plan, UserSubscription
from .serializers import (
    PlanSerializer,
    UserSubscriptionSerializer,
    SubscribeSerializer,
)


@api_view(["GET"])
@permission_classes([AllowAny])
def plan_list_view(request):
    plans = Plan.objects.filter(is_active=True).order_by("price")
    serializer = PlanSerializer(plans, many=True)
    return Response(serializer.data)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def my_subscription_view(request):
    subscription = getattr(request.user, "subscription", None)

    if not subscription or not subscription.plan:
        return Response(
            {
                "plan_name": "Starter",
                "plan_slug": "starter",
                "is_active": True,
                "is_default": True,
            },
            status=status.HTTP_200_OK,
        )

    serializer = UserSubscriptionSerializer(subscription)
    return Response(serializer.data, status=status.HTTP_200_OK)


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def subscribe_view(request):
    serializer = SubscribeSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)

    plan_slug = serializer.validated_data["plan_slug"]

    try:
        plan = Plan.objects.get(slug=plan_slug, is_active=True)
    except Plan.DoesNotExist:
        return Response(
            {"error": "Plan not found."},
            status=status.HTTP_404_NOT_FOUND,
        )

    subscription, created = UserSubscription.objects.get_or_create(
        user=request.user,
        defaults={
            "plan": plan,
            "start_date": timezone.now(),
            "end_date": UserSubscription.get_end_date_for_plan(plan),
            "is_active": True,
        },
    )

    if not created:
        subscription.plan = plan
        subscription.start_date = timezone.now()
        subscription.end_date = UserSubscription.get_end_date_for_plan(plan)
        subscription.is_active = True
        subscription.save()

    return Response(
        {
            "message": f"Subscribed to {plan.name} successfully.",
            "subscription": UserSubscriptionSerializer(subscription).data,
        },
        status=status.HTTP_200_OK,
    )