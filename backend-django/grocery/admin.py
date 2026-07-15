from django.contrib import admin
from .models import *

# ======================== Product Admin ========================

@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ['name', 'created_at']
    search_fields = ['name']


@admin.register(GroceryItem)
class GroceryItemAdmin(admin.ModelAdmin):
    list_display = ['name', 'category', 'price', 'quantity', 'rating', 'is_active', 'created_at']
    list_filter = ['category', 'is_active', 'created_at']
    search_fields = ['name', 'description']
    readonly_fields = ['created_at', 'updated_at']


@admin.register(GroceryItemImage)
class GroceryItemImageAdmin(admin.ModelAdmin):
    list_display = ['grocery_item', 'created_at']
    search_fields = ['grocery_item__name']



@admin.register(Discount)
class DiscountAdmin(admin.ModelAdmin):
    list_display = ['grocery_item', 'discount_percentage', 'start_date', 'end_date', 'is_active']
    list_filter = ['is_active', 'start_date']
    search_fields = ['grocery_item__name']




# ======================== Payment Admin ========================

@admin.register(PaymentMethod)
class PaymentMethodAdmin(admin.ModelAdmin):
    list_display = ['display_name', 'name', 'is_active']
    list_filter = ['is_active']




