from rest_framework.routers import DefaultRouter
from .views import ProductViewSet, UserViewSet, login_user
from django.urls import path

router = DefaultRouter()
router.register(r'products', ProductViewSet, basename='product')
router.register(r'users', UserViewSet, basename='products')
urlpatterns = router.urls+ [
    path(
        'login/',
        login_user
    ),
]