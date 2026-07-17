import { useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import './Category.css';
import api from '../api/axios';

const categories = [
  { 
    id: 'fruits', 
    name: 'Fruits & Vegetables', 
    icon: '🍎',
    image: '/images/category-fruits.jpg',
    count: 45,
    products: [
      { id: 3, name: 'Cucumber', image: '/images/thumb-cucumber.png', units: '1000 Units', rating: 4.7, price: 100 },
      { id: 4, name: 'Pineapple', image: '/images/pineapple.png', units: '10 Units', rating: 4.8, price: 1000 },
      { id: 5, name: 'Orange', image: '/images/orange.jpg', units: '10000 Units', rating: 4.6, price: 200 },
      { id: 6, name: 'Red Apple', image: '/images/red-apple.jpg', units: '1000 Units', rating: 4.9, price: 1000 },
      { id: 7, name: 'Green Apple', image: '/images/green-apple.jpg', units: '1000 Units', rating: 4.5, price: 1000 },
      { id: 8, name: 'Fresh Mango', image: '/images/mango.jpg', units: '500 Units', rating: 4.8, price: 500 },
      { id: 9, name: 'Organic Carrots', image: '/images/carrots.jpg', units: '800 Units', rating: 4.4, price: 300 },
      { id: 10, name: 'Fresh Tomatoes', image: '/images/tomatoes.jpg', units: '2000 Units', rating: 4.3, price: 150 },
    ]
  },
  { 
    id: 'juices', 
    name: 'Juices & Drinks', 
    icon: '🧃',
    image: '/images/category-juices.jpg',
    count: 28,
    products: [
      { id: 1, name: 'Fresh Bananas', image: '/images/thumb-bananas.png', units: '1000 Units', rating: 4.5, price: 800, discount: '-30%' },
      { id: 8, name: 'Fresh Mango', image: '/images/mango.jpg', units: '500 Units', rating: 4.8, price: 500 },
    ]
  },
  { 
    id: 'snacks', 
    name: 'Snacks & Biscuits', 
    icon: '🍪',
    image: '/images/category-snacks.jpg',
    count: 32,
    products: [
      { id: 2, name: 'Fam Crunchy Choco Cookies', image: '/images/thumb-biscuits.png', units: '100 Units', rating: 4.2, price: 800, discount: '-30%' },
    ]
  },
  { 
    id: 'dairy', 
    name: 'Dairy & Eggs', 
    icon: '🥛',
    image: '/images/category-dairy.jpg',
    count: 18,
    products: []
  },
  { 
    id: 'meat', 
    name: 'Meat & Fish', 
    icon: '🥩',
    image: '/images/category-meat.jpg',
    count: 24,
    products: []
  },
  { 
    id: 'groceries', 
    name: 'Groceries', 
    icon: '🛒',
    image: '/images/category-groceries.jpg',
    count: 56,
    products: []
  }
]

export default function Category() {
  const [selectedCategory, setSelectedCategory] = useState(categories[0])
  const [sortBy, setSortBy] = useState('popular')

  const sortedProducts = [...selectedCategory.products].sort((a, b) => {
    switch (sortBy) {
      case 'price-low': return a.price - b.price
      case 'price-high': return b.price - a.price
      case 'rating': return b.rating - a.rating
      default: return 0
    }
  })

  return (
    <div className="category-page py-4">
      <div className="container-fluid">
        {/* Breadcrumb */}
        <nav className="breadcrumb mb-4">
          <Link to="/" className="text-muted text-decoration-none">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-dark">Categories</span>
        </nav>

        <div className="row">
          {/* Sidebar - Categories */}
          <div className="col-lg-3 mb-4">
            <div className="card border-0 shadow-sm rounded-4 p-4">
              <h5 className="mb-4">Categories</h5>
              <nav className="category-nav">
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    className={`nav-item w-100 text-start d-flex align-items-center px-3 py-2 rounded-3 border-0 mb-2 ${
                      selectedCategory.id === cat.id ? 'bg-primary text-white' : 'bg-light'
                    }`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    <span className="fs-4 me-3">{cat.icon}</span>
                    <div>
                      <span className="d-block">{cat.name}</span>
                      <small className={selectedCategory.id === cat.id ? 'text-white-50' : 'text-muted'}>
                        {cat.count} items
                      </small>
                    </div>
                  </button>
                ))}
              </nav>
            </div>

            {/* Price Filter */}
            <div className="card border-0 shadow-sm rounded-4 p-4 mt-4">
              <h6 className="mb-3">Price Range</h6>
              <div className="form-check mb-2">
                <input className="form-check-input" type="checkbox" id="price1" />
                <label className="form-check-label" htmlFor="price1">Under ₦500</label>
              </div>
              <div className="form-check mb-2">
                <input className="form-check-input" type="checkbox" id="price2" />
                <label className="form-check-label" htmlFor="price2">₦500 - ₦1,000</label>
              </div>
              <div className="form-check mb-2">
                <input className="form-check-input" type="checkbox" id="price3" />
                <label className="form-check-label" htmlFor="price3">₦1,000 - ₦2,000</label>
              </div>
              <div className="form-check">
                <input className="form-check-input" type="checkbox" id="price4" />
                <label className="form-check-label" htmlFor="price4">Above ₦2,000</label>
              </div>
            </div>

            {/* Rating Filter */}
            <div className="card border-0 shadow-sm rounded-4 p-4 mt-4">
              <h6 className="mb-3">Rating</h6>
              {[4, 3, 2, 1].map(rating => (
                <div className="form-check mb-2" key={rating}>
                  <input className="form-check-input" type="checkbox" id={`rating${rating}`} />
                  <label className="form-check-label" htmlFor={`rating${rating}`}>
                    <span className="text-warning">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} width="14" height="14" className={i < rating ? 'text-warning' : 'text-muted'}>
                          <use href={i < rating ? '#star-solid' : '#star'}></use>
                        </svg>
                      ))}
                    </span>
                    <span className="ms-1">& Up</span>
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Main Content */}
          <div className="col-lg-9">
            {/* Category Header */}
            <div className="card border-0 shadow-sm rounded-4 p-4 mb-4">
              <div className="d-flex justify-content-between align-items-center">
                <div className="d-flex align-items-center">
                  <span className="fs-1 me-3">{selectedCategory.icon}</span>
                  <div>
                    <h3 className="mb-1">{selectedCategory.name}</h3>
                    <p className="text-muted mb-0">{selectedCategory.count} products</p>
                  </div>
                </div>
                <div className="d-flex align-items-center">
                  <label className="me-2 text-muted">Sort by:</label>
                  <select 
                    className="form-select rounded-3" 
                    style={{ width: '150px' }}
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="popular">Popular</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            {sortedProducts.length > 0 ? (
              <div className="product-grid row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-3">
                {sortedProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="card border-0 shadow-sm rounded-4 p-5 text-center">
                <span className="fs-1 mb-3">📦</span>
                <h5>No products in this category</h5>
                <p className="text-muted">Check back soon for new products!</p>
                <Link to="/" className="btn btn-primary rounded-3">Browse Other Categories</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}