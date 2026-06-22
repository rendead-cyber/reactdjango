from django.shortcuts import render
from .models import Product, User
from .serializer import ProductSerializer, UserSerializer
from rest_framework.viewsets import ModelViewSet
from rest_framework.permissions import IsAuthenticatedOrReadOnly
from rest_framework.response import Response
from rest_framework.decorators import api_view

# Create your views here.
class ProductViewSet(ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]

class UserViewSet(ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer

@api_view(['POST'])
def login_user(request):

    username = request.data.get("username")
    password = request.data.get("password")

    try:

        user = User.objects.get(
            username=username,
            password=password
        )

        return Response({
            "success": True,
            "id": user.id,
            "username": user.username,
            "email": user.email,
        })

    except User.DoesNotExist:

        return Response(
            {
                "success": False,
                "message": "Invalid Credentials"
            },
            status=400
        )
