from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from . import views

urlpatterns = [
    path('register/', views.register, name='register'),
    path('login/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('courses/', views.list_courses, name='list_courses'),
    path('courses/<int:pk>/', views.course_detail, name='course_detail'),
    path('cart/', views.get_cart, name='get_cart'),
    path('cart/add/', views.add_to_cart, name='add_to_cart'),
    path('cart/remove/<int:pk>/', views.remove_from_cart, name='remove_from_cart'),
    path('cart/clear/', views.clear_cart, name='clear_cart'),
    path('order/place/', views.place_order, name='place_order'),
    path('enrollments/', views.my_enrollments, name='my_enrollments'),
    path('admin/sales-summary/', views.sales_summary, name='sales_summary'),
]
