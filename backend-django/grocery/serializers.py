from rest_framework import serializers
from .models import *
from django.contrib.auth.models import User


# ======================== User & Auth Serializers ========================

class UserSerializer(serializers.ModelSerializer):
    """User model serializer"""
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name']
        read_only_fields = ['id']


class UserDetailSerializer(serializers.ModelSerializer):
    """User with profile details"""
    profile = serializers.SerializerMethodField()
    
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name', 'profile']
        read_only_fields = ['id']

    def get_profile(self, obj):
        if hasattr(obj, 'profile'):
            return ProfileSerializer(obj.profile).data
        return None


# ======================== Product Serializers ========================

class CategorySerializer(serializers.ModelSerializer):
    """Category model serializer"""
    class Meta:
        model = Category
        fields = ['id', 'name', 'description', 'icon', 'created_at']
        read_only_fields = ['id', 'created_at']


class ReviewSerializer(serializers.ModelSerializer):
    """Review model serializer"""
    user = UserSerializer(read_only=True)
    
    class Meta:
        model = Review
        fields = ['id', 'user', 'rating', 'comment', 'created_at']
        read_only_fields = ['id', 'created_at']


class GroceryItemImageSerializer(serializers.ModelSerializer):
    """Additional product images"""
    class Meta:
        model = GroceryItemImage
        fields = ['id', 'image', 'created_at']
        read_only_fields = ['id', 'created_at']


class DiscountSerializer(serializers.ModelSerializer):
    """Discount model serializer"""
    class Meta:
        model = Discount
        fields = ['id', 'discount_percentage', 'start_date', 'end_date', 'is_active']
        read_only_fields = ['id']


class GroceryItemSerializer(serializers.ModelSerializer):
    """Product model serializer"""
    category = CategorySerializer(read_only=True)
    reviews = ReviewSerializer(many=True, read_only=True)
    images = GroceryItemImageSerializer(many=True, read_only=True)
    discounts = DiscountSerializer(many=True, read_only=True)
    
    class Meta:
        model = GroceryItem
        fields = ['id', 'name', 'description', 'category', 'quantity', 'price', 
                  'image', 'rating', 'discount', 'units', 'is_active', 'reviews', 
                  'images', 'discounts', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']


class GroceryItemListSerializer(serializers.ModelSerializer):
    """Simplified product serializer for list view"""
    category = CategorySerializer(read_only=True)
    
    class Meta:
        model = GroceryItem
        fields = ['id', 'name', 'category', 'price', 'image', 'rating', 
                  'discount', 'units', 'quantity']
        read_only_fields = ['id']


class HeaderImageSerializer(serializers.ModelSerializer):
    """Banner image serializer"""
    class Meta:
        model = HeaderImage
        fields = ['id', 'image', 'title', 'is_active', 'created_at']
        read_only_fields = ['id', 'created_at']


# ======================== User Profile Serializers ========================

class ProfileSerializer(serializers.ModelSerializer):
    """User profile serializer"""
    user = UserSerializer(read_only=True)
    
    class Meta:
        model = Profile
        fields = ['id', 'user', 'profile_image', 'phone', 'bio', 'date_of_birth', 
                  'gender', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']


class AddressSerializer(serializers.ModelSerializer):
    """Address model serializer"""
    class Meta:
        model = Address
        fields = ['id', 'address_type', 'street_address', 'city', 'state', 
                  'postal_code', 'phone', 'is_default', 'created_at']
        read_only_fields = ['id', 'created_at']


class NotificationSerializer(serializers.ModelSerializer):
    """Notification model serializer"""
    class Meta:
        model = Notification
        fields = ['id', 'notification_type', 'title', 'message', 'is_read', 
                  'link', 'created_at']
        read_only_fields = ['id', 'created_at']


# ======================== Cart Serializers ========================

class CartItemSerializer(serializers.ModelSerializer):
    """Cart item serializer"""
    product = GroceryItemListSerializer(read_only=True)
    product_id = serializers.PrimaryKeyRelatedField(
        queryset=GroceryItem.objects.all(),
        write_only=True,
        source='product'
    )
    total = serializers.SerializerMethodField()
    
    class Meta:
        model = CartItem
        fields = ['id', 'product', 'product_id', 'quantity', 'total', 'added_at']
        read_only_fields = ['id', 'added_at']

    def get_total(self, obj):
        return str(obj.get_total())


class CartSerializer(serializers.ModelSerializer):
    """Shopping cart serializer"""
    items = CartItemSerializer(many=True, read_only=True)
    total = serializers.SerializerMethodField()
    
    class Meta:
        model = Cart
        fields = ['id', 'items', 'total', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']

    def get_total(self, obj):
        return str(obj.get_total())


# ======================== Order Serializers ========================

class OrderItemSerializer(serializers.ModelSerializer):
    """Order item serializer"""
    product = GroceryItemListSerializer(read_only=True)
    product_id = serializers.PrimaryKeyRelatedField(
        queryset=GroceryItem.objects.all(),
        write_only=True,
        source='product'
    )
    total = serializers.SerializerMethodField()
    
    class Meta:
        model = OrderItem
        fields = ['id', 'product', 'product_id', 'quantity', 'price', 
                  'discount_applied', 'total']
        read_only_fields = ['id', 'price', 'discount_applied']

    def get_total(self, obj):
        return str(obj.get_total())


class OrderSerializer(serializers.ModelSerializer):
    """Order model serializer"""
    items = OrderItemSerializer(many=True, read_only=True)
    user = UserSerializer(read_only=True)
    shipping_address = AddressSerializer(read_only=True)
    shipping_address_id = serializers.PrimaryKeyRelatedField(
        queryset=Address.objects.all(),
        write_only=True,
        source='shipping_address'
    )
    
    class Meta:
        model = Order
        fields = ['id', 'order_id', 'user', 'items', 'order_status', 'payment_status',
                  'subtotal', 'shipping_cost', 'tax', 'total', 'shipping_address',
                  'shipping_address_id', 'notes', 'created_at', 'updated_at', 'delivered_at']
        read_only_fields = ['id', 'order_id', 'user', 'created_at', 'updated_at']


class OrderListSerializer(serializers.ModelSerializer):
    """Simplified order serializer for list view"""
    items = OrderItemSerializer(many=True, read_only=True)
    
    class Meta:
        model = Order
        fields = ['id', 'order_id', 'order_status', 'payment_status', 'total', 
                  'items', 'created_at']
        read_only_fields = ['id', 'order_id', 'created_at']


# ======================== Payment Serializers ========================

class PaymentMethodSerializer(serializers.ModelSerializer):
    """Payment method serializer"""
    class Meta:
        model = PaymentMethod
        fields = ['id', 'name', 'display_name', 'description', 'is_active']
        read_only_fields = ['id']


class PaymentSerializer(serializers.ModelSerializer):
    """Payment transaction serializer"""
    payment_method = PaymentMethodSerializer(read_only=True)
    payment_method_id = serializers.PrimaryKeyRelatedField(
        queryset=PaymentMethod.objects.all(),
        write_only=True,
        source='payment_method'
    )
    order = OrderListSerializer(read_only=True)
    
    class Meta:
        model = Payment
        fields = ['id', 'order', 'payment_method', 'payment_method_id', 'amount',
                  'status', 'transaction_id', 'reference_code', 'created_at', 'updated_at']
        read_only_fields = ['id', 'transaction_id', 'created_at', 'updated_at']
