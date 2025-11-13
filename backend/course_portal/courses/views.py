from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated, IsAdminUser
from rest_framework.response import Response
from django.contrib.auth.models import User
from django.contrib.auth.hashers import make_password
from django.db import transaction

from .models import Course, CartItem, Enrollment
from .serializers import (
    UserSerializer, CourseSerializer, CartItemSerializer, EnrollmentSerializer
)

@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):
    username = request.data.get('username')
    email = request.data.get('email')
    password = request.data.get('password')

    if not all([username, email, password]):
        return Response({'detail': 'username, email and password required'}, status=status.HTTP_400_BAD_REQUEST)
    if User.objects.filter(username=username).exists():
        return Response({'detail': 'username exists'}, status=status.HTTP_400_BAD_REQUEST)
    if User.objects.filter(email=email).exists():
        return Response({'detail': 'email exists'}, status=status.HTTP_400_BAD_REQUEST)

    user = User.objects.create(username=username, email=email, password=make_password(password))
    serializer = UserSerializer(user)
    return Response(serializer.data, status=status.HTTP_201_CREATED)

@api_view(['GET'])
@permission_classes([AllowAny])
def list_courses(request):
    courses = Course.objects.all().order_by('-created_at')
    serializer = CourseSerializer(courses, many=True)
    return Response(serializer.data)

@api_view(['GET'])
@permission_classes([AllowAny])
def course_detail(request, pk):
    try:
        course = Course.objects.get(pk=pk)
    except Course.DoesNotExist:
        return Response({'detail': 'Not found'}, status=status.HTTP_404_NOT_FOUND)
    serializer = CourseSerializer(course)
    return Response(serializer.data)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_cart(request):
    items = CartItem.objects.filter(user=request.user).select_related('course')
    serializer = CartItemSerializer(items, many=True)
    return Response(serializer.data)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_to_cart(request):
    course_id = request.data.get('course_id')
    quantity = int(request.data.get('quantity', 1))
    try:
        course = Course.objects.get(pk=course_id)
    except Course.DoesNotExist:
        return Response({'detail': 'Course not found'}, status=status.HTTP_404_NOT_FOUND)
    item, created = CartItem.objects.get_or_create(user=request.user, course=course, defaults={'quantity': quantity})
    if not created:
        item.quantity = quantity
        item.save()
    serializer = CartItemSerializer(item)
    return Response(serializer.data, status=status.HTTP_201_CREATED)

@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def remove_from_cart(request, pk):
    try:
        item = CartItem.objects.get(pk=pk, user=request.user)
    except CartItem.DoesNotExist:
        return Response({'detail':'Not found'}, status=status.HTTP_404_NOT_FOUND)
    item.delete()
    return Response({'detail':'Removed'}, status=status.HTTP_200_OK)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def clear_cart(request):
    CartItem.objects.filter(user=request.user).delete()
    return Response({'detail':'Cart cleared'}, status=status.HTTP_200_OK)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def place_order(request):
    
    payment_status = request.data.get('payment_status', 'success')
    if payment_status != 'success':
        return Response({'detail':'Payment failed'}, status=status.HTTP_400_BAD_REQUEST)

    cart_items = CartItem.objects.filter(user=request.user).select_related('course')
    if not cart_items.exists():
        return Response({'detail':'Cart is empty'}, status=status.HTTP_400_BAD_REQUEST)

    with transaction.atomic():
        order_ref = f"ORDER-{request.user.id}-{CartItem.objects.filter(user=request.user).count()}"
        created = []
        for it in cart_items:
            enrollment, _ = Enrollment.objects.get_or_create(user=request.user, course=it.course, defaults={'order_reference': order_ref})
            created.append(enrollment)
        cart_items.delete()

    serializer = EnrollmentSerializer(created, many=True)
    return Response({"detail":"Order placed", "enrollments": serializer.data}, status=status.HTTP_201_CREATED)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def my_enrollments(request):
    qs = Enrollment.objects.filter(user=request.user).select_related('course')
    serializer = EnrollmentSerializer(qs, many=True)
    return Response(serializer.data)

from django.db.models import Sum, Count
@api_view(['GET'])
@permission_classes([IsAdminUser])
def sales_summary(request):
    data = (Enrollment.objects
            .values('course__id', 'course__title')
            .annotate(total_students=Count('id'))
            .order_by('-total_students'))
    return Response(data)
