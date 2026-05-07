from pathlib import Path

root = Path('backend-django/groceryhub/urls.py')
text = root.read_text(encoding='utf-8')
text = text.replace("path('/', include('grocery.urls'))", "path('', include('grocery.urls'))")
root.write_text(text, encoding='utf-8')

app_urls = Path('backend-django/grocery/urls.py')
app_urls.write_text(
"from django.urls import path\nfrom .views import GroceryListView, GroceryDetailView, ProductSearchView\n\nurlpatterns = [\n    path('grocery/', GroceryListView.as_view(), name='grocery-list'),\n    path('grocery/<int:pk>/', GroceryDetailView.as_view(), name='grocery-detail'),\n    path('grocery/search/', ProductSearchView.as_view(), name='grocery-search'),\n]\n",
encoding='utf-8')
print('patched')
