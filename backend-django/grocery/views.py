from django.shortcuts import render
from django.utils import timezone
from django.db.models import Q
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated, AllowAny
from .models import *
from .serializers import *
import uuid


# ======================== Authentication Views ========================

class RegisterView(APIView):
    """User registration"""
    permission_classes = [AllowAny]
    
    def post(self, request):
        username = request.data.get('username')
        email = request.data.get('email')
        password = request.data.get('password')
        first_name = request.data.get('first_name', '')
        last_name = request.data.get('last_name', '')
        
        if not username or not email or not password:
            return Response({'error': 'username, email, and password are required'}, status=400)
        
        if User.objects.filter(username=username).exists():
            return Response({'error': 'Username already exists'}, status=400)
        
        if User.objects.filter(email=email).exists():
            return Response({'error': 'Email already exists'}, status=400)
        
        user = User.objects.create_user(
            username=username,
            email=email,
            password=password,
            first_name=first_name,
            last_name=last_name
        )
        
        # Create profile
        Profile.objects.create(user=user)
        
        # Create cart
        Cart.objects.create(user=user)
        
        return Response(UserDetailSerializer(user).data, status=201)


class UserDetailView(APIView):
    """Get current user details"""
    permission_classes = [IsAuthenticated]
    
    def get(self, request):
        return Response(UserDetailSerializer(request.user).data)

    def put(self, request):
        user = request.user
        user.first_name = request.data.get('first_name', user.first_name)
        user.last_name = request.data.get('last_name', user.last_name)
        user.email = request.data.get('email', user.email)
        user.save()
        return Response(UserDetailSerializer(user).data)


# ======================== Product Views ========================

class CategoryListView(APIView):
    """List all categories"""
    permission_classes = [AllowAny]
    
    def get(self, request):
        categories = Category.objects.all()
        serializer = CategorySerializer(categories, many=True)
        return Response(serializer.data)

    def post(self, request):
        serializer = CategorySerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=201)
        return Response(serializer.errors, status=400)


class CategoryDetailView(APIView):
    """Get, update, delete category"""
    permission_classes = [AllowAny]
    
    def get_object(self, pk):
        try:
            return Category.objects.get(pk=pk)
        except Category.DoesNotExist:
            return None

    def get(self, request, pk):
        category = self.get_object(pk)
        if not category:
            return Response(status=404)
        return Response(CategorySerializer(category).data)

    def put(self, request, pk):
        category = self.get_object(pk)
        if not category:
            return Response(status=404)
        serializer = CategorySerializer(category, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=400)

    def delete(self, request, pk):
        category = self.get_object(pk)
        if not category:
            return Response(status=404)
        category.delete()
        return Response(status=204)


class GroceryListView(APIView):
    """List all products"""
    permission_classes = [AllowAny]
    
    def get(self, request):
        grocery_items = GroceryItem.objects.filter(is_active=True)
        
        # Filter by category
        category_id = request.query_params.get('category_id')
        if category_id:
            grocery_items = grocery_items.filter(category_id=category_id)
        
        # Search
        search = request.query_params.get('search')
        if search:
            grocery_items = grocery_items.filter(
                Q(name__icontains=search) | Q(description__icontains=search)
            )
        
        serializer = GroceryItemListSerializer(grocery_items, many=True)
        return Response(serializer.data)
    
    def post(self, request):
        serializer = GroceryItemSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=201)
        return Response(serializer.errors, status=400)


class GroceryDetailView(APIView):
    """Get, update, delete product"""
    permission_classes = [AllowAny]
    
    def get_object(self, pk):
        try:
            return GroceryItem.objects.get(pk=pk)
        except GroceryItem.DoesNotExist:
            return None

    def get(self, request, pk):
        grocery_item = self.get_object(pk)
        if grocery_item is None:
            return Response(status=404)
        serializer = GroceryItemSerializer(grocery_item)
        return Response(serializer.data)

    def put(self, request, pk):
        grocery_item = self.get_object(pk)
        if grocery_item is None:
            return Response(status=404)
        serializer = GroceryItemSerializer(grocery_item, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=400)

    def delete(self, request, pk):
        grocery_item = self.get_object(pk)
        if grocery_item is None:
            return Response(status=404)
        grocery_item.delete()
        return Response(status=204)


class ProductSearchView(APIView):
    """Search products"""
    permission_classes = [AllowAny]
    
    def get(self, request):
        query = request.query_params.get('q', '')
        grocery_items = GroceryItem.objects.filter(
            Q(name__icontains=query) | Q(description__icontains=query),
            is_active=True
        )
        serializer = GroceryItemListSerializer(grocery_items, many=True)
        return Response(serializer.data)


class GroceryImageUploadView(APIView):
    """Upload product image"""
    def post(self, request, pk):
        grocery_item = GroceryItem.objects.get(pk=pk)
        image = request.FILES.get('image')
        if image:
            grocery_item.image = image
            grocery_item.save()
            return Response({'message': 'Image uploaded successfully'}, status=200)
        return Response({'error': 'No image provided'}, status=400)


class HeaderImageListView(APIView):
    """List banner images"""
    permission_classes = [AllowAny]
    
    def get(self, request):
        images = HeaderImage.objects.filter(is_active=True)
        serializer = HeaderImageSerializer(images, many=True)
        return Response(serializer.data)

    def post(self, request):
        serializer = HeaderImageSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=201)
        return Response(serializer.errors, status=400)


class ReviewListView(APIView):
    """List and create reviews"""
    permission_classes = [AllowAny]
    
    def get(self, request, product_id):
        reviews = Review.objects.filter(grocery_item_id=product_id)
        serializer = ReviewSerializer(reviews, many=True)
        return Response(serializer.data)

    def post(self, request, product_id):
        if not request.user.is_authenticated:
            return Response({'error': 'Authentication required'}, status=401)
        
        try:
            product = GroceryItem.objects.get(pk=product_id)
        except GroceryItem.DoesNotExist:
            return Response({'error': 'Product not found'}, status=404)
        
        serializer = ReviewSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(grocery_item=product, user=request.user)
            return Response(serializer.data, status=201)
        return Response(serializer.errors, status=400)


# ======================== User Profile Views ========================

class ProfileDetailView(APIView):
    """Get and update user profile"""
    permission_classes = [IsAuthenticated]
    
    def get(self, request):
        profile = request.user.profile
        return Response(ProfileSerializer(profile).data)

    def put(self, request):
        profile = request.user.profile
        serializer = ProfileSerializer(profile, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=400)


class AddressListView(APIView):
    """List and create user addresses"""
    permission_classes = [IsAuthenticated]
    
    def get(self, request):
        addresses = Address.objects.filter(user=request.user)
        serializer = AddressSerializer(addresses, many=True)
        return Response(serializer.data)

    def post(self, request):
        serializer = AddressSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(user=request.user)
            return Response(serializer.data, status=201)
        return Response(serializer.errors, status=400)


class AddressDetailView(APIView):
    """Get, update, delete address"""
    permission_classes = [IsAuthenticated]
    
    def get_object(self, pk, user):
        try:
            return Address.objects.get(pk=pk, user=user)
        except Address.DoesNotExist:
            return None

    def get(self, request, pk):
        address = self.get_object(pk, request.user)
        if not address:
            return Response(status=404)
        return Response(AddressSerializer(address).data)

    def put(self, request, pk):
        address = self.get_object(pk, request.user)
        if not address:
            return Response(status=404)
        serializer = AddressSerializer(address, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=400)

    def delete(self, request, pk):
        address = self.get_object(pk, request.user)
        if not address:
            return Response(status=404)
        address.delete()
        return Response(status=204)


class NotificationListView(APIView):
    """List user notifications"""
    permission_classes = [IsAuthenticated]
    
    def get(self, request):
        notifications = Notification.objects.filter(user=request.user)
        serializer = NotificationSerializer(notifications, many=True)
        return Response(serializer.data)


class NotificationDetailView(APIView):
    """Mark notification as read"""
    permission_classes = [IsAuthenticated]
    
    def put(self, request, pk):
        try:
            notification = Notification.objects.get(pk=pk, user=request.user)
        except Notification.DoesNotExist:
            return Response(status=404)
        
        notification.is_read = True
        notification.save()
        return Response(NotificationSerializer(notification).data)


# ======================== Cart Views ========================

class CartDetailView(APIView):
    """Get user cart"""
    permission_classes = [IsAuthenticated]
    
    def get(self, request):
        cart, _ = Cart.objects.get_or_create(user=request.user)
        return Response(CartSerializer(cart).data)


class CartAddItemView(APIView):
    """Add item to cart"""
    permission_classes = [IsAuthenticated]
    
    def post(self, request):
        cart, _ = Cart.objects.get_or_create(user=request.user)
        product_id = request.data.get('product_id')
        quantity = request.data.get('quantity', 1)
        
        try:
            product = GroceryItem.objects.get(pk=product_id)
        except GroceryItem.DoesNotExist:
            return Response({'error': 'Product not found'}, status=404)
        
        item, created = CartItem.objects.get_or_create(
            cart=cart,
            product=product,
            defaults={'quantity': quantity}
        )
        
        if not created:
            item.quantity += int(quantity)
            item.save()
        
        return Response(CartSerializer(cart).data)


class CartRemoveItemView(APIView):
    """Remove item from cart"""
    permission_classes = [IsAuthenticated]
    
    def delete(self, request, item_id):
        cart = Cart.objects.get(user=request.user)
        try:
            item = CartItem.objects.get(pk=item_id, cart=cart)
            item.delete()
        except CartItem.DoesNotExist:
            return Response({'error': 'Item not found'}, status=404)
        
        return Response(CartSerializer(cart).data)


class CartUpdateItemView(APIView):
    """Update cart item quantity"""
    permission_classes = [IsAuthenticated]
    
    def put(self, request, item_id):
        cart = Cart.objects.get(user=request.user)
        try:
            item = CartItem.objects.get(pk=item_id, cart=cart)
        except CartItem.DoesNotExist:
            return Response({'error': 'Item not found'}, status=404)
        
        quantity = request.data.get('quantity')
        if quantity:
            item.quantity = int(quantity)
            item.save()
        
        return Response(CartSerializer(cart).data)


class CartClearView(APIView):
    """Clear entire cart"""
    permission_classes = [IsAuthenticated]
    
    def post(self, request):
        cart = Cart.objects.get(user=request.user)
        cart.items.all().delete()
        return Response(CartSerializer(cart).data)


# ======================== Order Views ========================

class OrderListView(APIView):
    """List user orders"""
    permission_classes = [IsAuthenticated]
    
    def get(self, request):
        orders = Order.objects.filter(user=request.user)
        serializer = OrderListSerializer(orders, many=True)
        return Response(serializer.data)


class OrderDetailView(APIView):
    """Get order details"""
    permission_classes = [IsAuthenticated]
    
    def get_object(self, order_id, user):
        try:
            return Order.objects.get(order_id=order_id, user=user)
        except Order.DoesNotExist:
            return None

    def get(self, request, order_id):
        order = self.get_object(order_id, request.user)
        if not order:
            return Response(status=404)
        return Response(OrderSerializer(order).data)


class CreateOrderView(APIView):
    """Create new order from cart"""
    permission_classes = [IsAuthenticated]
    
    def post(self, request):
        cart = Cart.objects.get(user=request.user)
        
        if not cart.items.exists():
            return Response({'error': 'Cart is empty'}, status=400)
        
        address_id = request.data.get('address_id')
        shipping_cost = float(request.data.get('shipping_cost', 0))
        notes = request.data.get('notes', '')
        
        try:
            address = Address.objects.get(pk=address_id, user=request.user)
        except Address.DoesNotExist:
            return Response({'error': 'Address not found'}, status=404)
        
        # Calculate totals
        subtotal = cart.get_total()
        tax = subtotal * 0.075  # 7.5% tax
        total = subtotal + shipping_cost + tax
        
        # Create order
        order_id = f"ORD-{uuid.uuid4().hex[:8].upper()}"
        order = Order.objects.create(
            user=request.user,
            order_id=order_id,
            shipping_address=address,
            subtotal=subtotal,
            shipping_cost=shipping_cost,
            tax=tax,
            total=total,
            notes=notes
        )
        
        # Create order items from cart
        for cart_item in cart.items.all():
            OrderItem.objects.create(
                order=order,
                product=cart_item.product,
                quantity=cart_item.quantity,
                price=cart_item.product.price,
                discount_applied=0
            )
        
        # Clear cart
        cart.items.all().delete()
        
        # Create notification
        Notification.objects.create(
            user=request.user,
            notification_type='order',
            title='Order Placed',
            message=f'Your order {order_id} has been placed successfully',
            link=f'/order/{order_id}'
        )
        
        return Response(OrderSerializer(order).data, status=201)


class OrderStatusView(APIView):
    """Get order status for tracking"""
    permission_classes = [AllowAny]
    
    def get(self, request, order_id):
        try:
            order = Order.objects.get(order_id=order_id)
        except Order.DoesNotExist:
            return Response({'error': 'Order not found'}, status=404)
        
        return Response({
            'order_id': order.order_id,
            'status': order.order_status,
            'payment_status': order.payment_status,
            'total': str(order.total),
            'created_at': order.created_at,
            'updated_at': order.updated_at
        })


# ======================== Payment Views ========================

class PaymentMethodListView(APIView):
    """List available payment methods"""
    permission_classes = [AllowAny]
    
    def get(self, request):
        methods = PaymentMethod.objects.filter(is_active=True)
        serializer = PaymentMethodSerializer(methods, many=True)
        return Response(serializer.data)


class ProcessPaymentView(APIView):
    """Process payment for order"""
    permission_classes = [IsAuthenticated]
    
    def post(self, request):
        order_id = request.data.get('order_id')
        payment_method_id = request.data.get('payment_method_id')
        
        try:
            order = Order.objects.get(order_id=order_id, user=request.user)
        except Order.DoesNotExist:
            return Response({'error': 'Order not found'}, status=404)
        
        try:
            payment_method = PaymentMethod.objects.get(pk=payment_method_id)
        except PaymentMethod.DoesNotExist:
            return Response({'error': 'Payment method not found'}, status=404)
        
        # Create payment record
        reference_code = f"PAY-{uuid.uuid4().hex[:8].upper()}"
        payment = Payment.objects.create(
            order=order,
            payment_method=payment_method,
            amount=order.total,
            reference_code=reference_code
        )
        
        # Simulate payment processing
        payment.status = 'completed'
        payment.transaction_id = f"TXN-{uuid.uuid4().hex[:12].upper()}"
        payment.save()
        
        # Update order payment status
        order.payment_status = 'paid'
        order.order_status = 'processing'
        order.save()
        
        # Create notification
        Notification.objects.create(
            user=request.user,
            notification_type='order',
            title='Payment Successful',
            message=f'Payment for order {order_id} has been received',
            link=f'/order/{order_id}'
        )
        
        return Response(PaymentSerializer(payment).data, status=201)


class PaymentStatusView(APIView):
    """Get payment status"""
    permission_classes = [IsAuthenticated]
    
    def get(self, request, order_id):
        try:
            payment = Payment.objects.get(order__order_id=order_id, order__user=request.user)
        except Payment.DoesNotExist:
            return Response({'error': 'Payment not found'}, status=404)
        
        return Response(PaymentSerializer(payment).data)

