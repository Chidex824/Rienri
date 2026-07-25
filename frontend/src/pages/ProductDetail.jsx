import { useState, useEffect } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { addToCart } from '../Order/Cart';
import ProductCard from '../components/ProductCard';
import api from '../api/axios';
import './ProductDetail.css';

const relatedProducts = [
  { id: 2, name: 'Fam Crunchy Choco Cookies', image: '/images/thumb-biscuits.png', price: 800 },
  { id: 4, name: 'Pineapple', image: '/images/pineapple.png', price: 1000 },
  { id: 6, name: 'Red Apple', image: '/images/red-apple.jpg', price: 1000 },
  { id: 8, name: 'Fresh Mango', image: '/images/mango.jpg', price: 500 },
]

const getPlaceholderProduct = (data) => ({
  id: data.id,
  name: data.name || 'Unknown Product',
  image: data.image || '/images/thumb-bananas.png',
  units: data.quantity ? `${data.quantity} Units` : '1 Unit',
  rating: data.rating ?? 4.5,
  price: data.price ?? 0,
  discount: data.discount || null,
  description: data.description || 'Product description is unavailable.',
  category: data.category || 'Grocery',
})

export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [selectedRating, setSelectedRating] = useState(0)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [addedToCart, setAddedToCart] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  useEffect(() => {
    setLoading(true)
    setError(null)

    api.get(`/grocery/${id}/`)
      .then((response) => {
        setProduct(getPlaceholderProduct(response.data))
      })
      .catch((err) => {
        if (err.response?.status === 404) {
          setError('Product not found.')
        } else {
          console.error('Failed to load product detail', err)
          setError('Unable to load product details from the backend.')
        }
      })
      .finally(() => setLoading(false))
  }, [id])

  const handleMinus = () => {
    if (quantity > 1) setQuantity(quantity - 1)
  }

  const handlePlus = () => {
    setQuantity(quantity + 1)
  }

  const handleAddToCart = () => {
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
    addToCart(product, quantity)
    console.log(`Added ${quantity} x ${product.name} to cart`)
  }

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted)
    console.log(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist')
  }

  const handleRating = (rating) => {
    setSelectedRating(rating)
    console.log(`Rated ${rating} stars`)
  }

  if (loading) {
    return <div className="p-5 text-center">Loading product details...</div>
  }

  if (error) {
    return <div className="p-5 text-danger text-center">{error}</div>
  }

  if (!product) {
    return <Navigate to="/" replace />
  }

  return (
    <div className="product-detail-page py-5">
      <div className="container-fluid">
        <nav className="breadcrumb mb-4">
          <Link to="/" className="text-muted text-decoration-none">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/category" className="text-muted text-decoration-none">{product.category}</Link>
          <span className="mx-2">/</span>
          <span className="text-dark">{product.name}</span>
        </nav>

        <div className="row">
          <div className="col-lg-6 mb-4">
            <div className="product-image-container position-relative">
              {product.discount && (
                <span className="badge bg-success position-absolute m-3" style={{ top: 0, left: 0, zIndex: 1 }}>
                  {product.discount}
                </span>
              )}
              <img
                src={product.image}
                alt={product.name}
                className="img-fluid rounded-4"
                style={{ width: '100%', maxHeight: '500px', objectFit: 'contain' }}
              />
            </div>
          </div>

          <div className="col-lg-6">
            <div className="product-info">
              <h2 className="mb-3">{product.name}</h2>

              <div className="d-flex align-items-center mb-3">
                <span className="text-muted me-3">Category: {product.category}</span>
                <span className="text-muted">Units: {product.units}</span>
              </div>

              <div className="rating-section mb-4">
                <span className="me-2">Rating:</span>
                <div className="d-inline-flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      className="btn p-0 border-0 bg-transparent"
                      onClick={() => handleRating(star)}
                      style={{ cursor: 'pointer' }}
                    >
                      <svg
                        width="24"
                        height="24"
                        className={star <= (selectedRating || product.rating) ? 'text-warning' : 'text-muted'}
                      >
                        <use href={star <= (selectedRating || product.rating) ? '#star-solid' : '#star'}></use>
                      </svg>
                    </button>
                  ))}
                  <span className="ms-2 text-muted">({product.rating})</span>
                </div>
              </div>

              <div className="price-section mb-4">
                {product.discount && (
                  <span className="text-muted text-decoration-line-through me-2">
                    ₦{(product.price * 1.3).toFixed(2)}
                  </span>
                )}
                <span className="h3 text-primary fw-bold">₦{product.price.toFixed(2)}</span>
              </div>

              <p className="product-description mb-4">{product.description}</p>

              <div className="quantity-section mb-4">
                <label className="me-3">Quantity:</label>
                <div className="input-group product-qty" style={{ width: '150px' }}>
                  <span className="input-group-btn">
                    <button
                      type="button"
                      className="quantity-left-minus btn btn-danger btn-number"
                      onClick={handleMinus}
                    >
                      <svg width="16" height="16">
                        <use href="#minus"></use>
                      </svg>
                    </button>
                  </span>
                  <input
                    type="text"
                    className="form-control text-center"
                    value={quantity}
                    readOnly
                  />
                  <span className="input-group-btn">
                    <button
                      type="button"
                      className="quantity-right-plus btn btn-success btn-number"
                      onClick={handlePlus}
                    >
                      <svg width="16" height="16">
                        <use href="#plus"></use>
                      </svg>
                    </button>
                  </span>
                </div>
              </div>

              <div className="action-buttons d-flex gap-3 mb-4">
                <button
                  className={`btn btn-primary btn-lg rounded-3 ${addedToCart ? 'success' : ''}`}
                  onClick={handleAddToCart}
                >
                  {addedToCart ? (
                    <>
                      <svg width="20" height="20" className="me-2">
                        <use href="#check"></use>
                      </svg>
                      Added to Cart
                    </>
                  ) : (
                    <>
                      <svg width="20" height="20" className="me-2">
                        <use href="#cart"></use>
                      </svg>
                      Add to Cart
                    </>
                  )}
                </button>

                <button
                  className={`btn btn-outline-danger btn-lg rounded-3 ${isWishlisted ? 'active' : ''}`}
                  onClick={handleWishlist}
                >
                  <svg width="24" height="24" className={isWishlisted ? 'text-danger' : ''}>
                    <use href={isWishlisted ? '#heart-solid' : '#heart'}></use>
                  </svg>
                </button>
              </div>

              <div className="product-meta mt-4 pt-4 border-top">
                <div className="row">
                  <div className="col-6 mb-2">
                    <span className="text-muted">SKU:</span>
                    <span className="ms-2">GH-{product.id.toString().padStart(4, '0')}</span>
                  </div>
                  <div className="col-6 mb-2">
                    <span className="text-muted">Category:</span>
                    <span className="ms-2">{product.category}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="related-products mt-5 pt-4">
          <h4 className="mb-4">You May Also Like</h4>
          <div className="row">
            {relatedProducts.map((item) => (
              <div className="col-md-3 col-6 mb-3" key={item.id}>
                <div className="card border-0 shadow-sm rounded-3 p-3">
                  <img src={item.image} alt={item.name} className="img-fluid mb-2" />
                  <h6 className="mb-1">{item.name}</h6>
                  <span className="text-primary fw-bold">₦{item.price}</span>
                  <Link to={`/product/${item.id}`} className="btn btn-sm btn-outline-primary mt-2 rounded-3">
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
