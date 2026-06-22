from rest_framework import serializers
from .models import Product, User


class ProductSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField

    class Meta:
        model = Product
        fields = '__all__'
        read_only_fields = ['id', 'created_at']

class UserSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField

    class Meta:
        model = User
        fields = '__all__'