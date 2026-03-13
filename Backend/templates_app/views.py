from rest_framework import generics, permissions
from .models import Template
from .serializers import TemplateSerializer
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .models import CartItem, Template, TemplatePurchase
from .serializers import CartItemSerializer, AddToCartSerializer

class TemplateListView(generics.ListAPIView):
    serializer_class = TemplateSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        template_type = self.request.query_params.get("type")
        search = self.request.query_params.get("search")

        qs = Template.objects.filter(is_active=True)

        if template_type:
            qs = qs.filter(template_type=template_type)

        if search:
            qs = qs.filter(name__icontains=search)

        return qs.order_by("id")
    


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def get_cart(request):
    items = CartItem.objects.filter(user=request.user).select_related("template")
    serializer = CartItemSerializer(items, many=True)

    total = sum(item.template.price for item in items)

    return Response({
        "items": serializer.data,
        "total": total
    })


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def add_to_cart(request):
    serializer = AddToCartSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)

    template_id = serializer.validated_data["template_id"]

    template = Template.objects.get(id=template_id)

    CartItem.objects.get_or_create(
        user=request.user,
        template=template
    )

    return Response({"message": "Added to cart"})


@api_view(["DELETE"])
@permission_classes([IsAuthenticated])
def remove_from_cart(request, item_id):
    CartItem.objects.filter(id=item_id, user=request.user).delete()

    return Response({"message": "Removed"})


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def checkout_cart(request):
    items = CartItem.objects.filter(user=request.user)

    purchases = []

    for item in items:
        purchase, _ = TemplatePurchase.objects.get_or_create(
            user=request.user,
            template=item.template,
            defaults={
                "price": item.template.price
            }
        )

        purchases.append(purchase)

    items.delete()

    return Response({
        "message": "Templates purchased successfully"
    })



@api_view(["GET"])
@permission_classes([IsAuthenticated])
def get_purchased_templates(request):
    purchased_ids = list(
        TemplatePurchase.objects.filter(user=request.user).values_list("template_id", flat=True)
    )
    return Response({"purchased_template_ids": purchased_ids})