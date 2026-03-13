from rest_framework import serializers
from rest_framework import serializers
from .models import CartItem, TemplatePurchase
from .models import Template

class TemplateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Template
        fields = '__all__'



class CartItemSerializer(serializers.ModelSerializer):
    template_name = serializers.CharField(source="template.name", read_only=True)
    template_price = serializers.DecimalField(
        source="template.price", max_digits=10, decimal_places=2, read_only=True
    )

    class Meta:
        model = CartItem
        fields = ["id", "template", "template_name", "template_price"]


class AddToCartSerializer(serializers.Serializer):
    template_id = serializers.IntegerField()