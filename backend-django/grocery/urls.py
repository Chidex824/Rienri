from django.urls import path
from .views import (
    # Auth
    RegisterView, UserDetailView,
    # Categories
    CategoryListView, CategoryDetailView,
    # Products
    GroceryListView, GroceryDetailView, ProductSearchView, GroceryImageUploadView,
    HeaderImageListView, ReviewListView,
    # Profile
    ProfileDetailView, AddressListView, AddressDetailView,
    NotificationListView, NotificationDetailView,
    # Cart
    CartDetailView, CartAddItemView, CartRemoveItemView, CartUpdateItemView, CartClearView,
    # Orders
    OrderListView, OrderDetailView, CreateOrderView, OrderStatusView,
    # Payments
    PaymentMethodListView, ProcessPaymentView, PaymentStatusView
)

urlpatterns = [
    # ======================== Auth Endpoints ========================
    path('auth/register/', RegisterView.as_view(), name='register'),
    path('auth/user/', UserDetailView.as_view(), name='user-detail'),
    
    # ======================== Category Endpoints ========================
    path('categories/', CategoryListView.as_view(), name='category-list'),
    path('categories/<int:pk>/', CategoryDetailView.as_view(), name='category-detail'),
    
    # ======================== Product Endpoints ========================
    path('', GroceryListView.as_view(), name='grocery-root'),
    path('grocery/', GroceryListView.as_view(), name='grocery-list'),
    path('grocery/<int:pk>/', GroceryDetailView.as_view(), name='grocery-detail'),
    path('grocery/search/', ProductSearchView.as_view(), name='grocery-search'),
    path('grocery/<int:pk>/upload-image/', GroceryImageUploadView.as_view(), name='grocery-image-upload'),
    path('banner/', HeaderImageListView.as_view(), name='header-image-list'),
    path('product/<int:product_id>/reviews/', ReviewListView.as_view(), name='review-list'),
    
    # ======================== User Profile Endpoints ========================
    path('profile/', ProfileDetailView.as_view(), name='profile-detail'),
    path('addresses/', AddressListView.as_view(), name='address-list'),
    path('addresses/<int:pk>/', AddressDetailView.as_view(), name='address-detail'),
    path('notifications/', NotificationListView.as_view(), name='notification-list'),
    path('notifications/<int:pk>/', NotificationDetailView.as_view(), name='notification-detail'),
    
    # ======================== Cart Endpoints ========================
    path('cart/', CartDetailView.as_view(), name='cart-detail'),
    path('cart/add/', CartAddItemView.as_view(), name='cart-add-item'),
    path('cart/items/<int:item_id>/', CartRemoveItemView.as_view(), name='cart-remove-item'),
    path('cart/items/<int:item_id>/update/', CartUpdateItemView.as_view(), name='cart-update-item'),
    path('cart/clear/', CartClearView.as_view(), name='cart-clear'),
    
    # ======================== Order Endpoints ========================
    path('orders/', OrderListView.as_view(), name='order-list'),
    path('orders/<str:order_id>/', OrderDetailView.as_view(), name='order-detail'),
    path('orders/create/', CreateOrderView.as_view(), name='order-create'),
    path('orders/<str:order_id>/status/', OrderStatusView.as_view(), name='order-status'),
    
    # ======================== Payment Endpoints ========================
    path('payment-methods/', PaymentMethodListView.as_view(), name='payment-method-list'),
    path('payments/process/', ProcessPaymentView.as_view(), name='payment-process'),
    path('payments/<str:order_id>/status/', PaymentStatusView.as_view(), name='payment-status'),
]
