import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { addToCart } from '../Order/Cart';
import './ProductCard.css'
import ProductDetail from '../pages/ProductDetail';


export default function ProductCard({ product, productNumber }) {
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [userRating, setUserRating] = useState(0)
  const [showAdded, setShowAdded] = useState(false)

  const handleMinus = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (quantity > 1) setQuantity(quantity - 1)
  }

  const handlePlus = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setQuantity(quantity + 1)
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsWishlisted(!isWishlisted)
    console.log(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist')
  }

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setShowAdded(true)
    console.log(`Added ${quantity} x ${product.name} to cart`)
    
    // Add to shared cart state
    addToCart(product, quantity)
    
    setTimeout(() => setShowAdded(false), 2000)
  }

  const handleRating = (e, rating) => {
    e.preventDefault()
    e.stopPropagation()
    setUserRating(rating)
    console.log(`Rated ${rating} stars for ${product.name}`)
  }

  const formatPrice = (price) => {
    return `₦${Number(price).toFixed(2)}`
  }

  if (!product) return null

  return (
    <div className="col">
      <div className="product-item">
        {product?.discount && (
          <span className="badge bg-success position-absolute m-3">{product.discount}</span>
        )}
        <button 
          className={`btn-wishlist ${isWishlisted ? 'text-danger' : ''}`}
          onClick={handleWishlist}
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
        >
          <svg width="24" height="24" className={isWishlisted ? 'text-danger' : ''}>
            <use href={isWishlisted ? '#heart-solid' : '#heart'}></use>
          </svg>
        </button>
        <figure>
          <Link to={`/product/${product.id}`} title={product.name}>
            <img src={product.image} className="tab-image" alt={product.name} />
          </Link>
          {productNumber && (
            <span className="product-number position-absolute top-0 start-0 bg-primary text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: '28px', height: '28px', fontSize: '12px', fontWeight: 'bold' }}>
              {productNumber}
              {ProductDetail}
            </span>
          )}
        </figure>
        <h3>
          <Link to={`/product/${product.id}`} className="text-decoration-none text-dark">
            {product.name}
          </Link>
        </h3>
        <span className="qty">{product.units}</span>
        
        {/* Interactive Star Rating */}
        <span className="rating d-block mb-2">
          <span onClick={(e) => e.preventDefault()} className="d-inline-flex">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                className="btn p-0 border-0 bg-transparent"
                onClick={(e) => handleRating(e, star)}
                style={{ cursor: 'pointer' }}
              >
                <svg 
                  width="18" 
                  height="18" 
                  className={star <= (userRating || product?.rating) ? 'text-warning' : 'text-muted'}
                >
                  <use href={star <= (userRating || product?.rating) ? '#star-solid' : '#star'}></use>
                </svg>
              </button>
            ))}
          </span>
          <span className="ms-1 text-muted">({product?.rating ?? 0})</span>
        </span>
        
        <span className="price">{formatPrice(product?.price ?? 0)}</span>
        <div className="d-flex align-items-center justify-content-between">
          <div className="input-group product-qty">
            <span className="input-group-btn">
              <button 
                type="button" 
                className="quantity-left-minus btn btn-danger btn-number" 
                data-type="minus"
                onClick={handleMinus}
              >
                <svg width="16" height="16">
                  <use href="#minus"></use>
                </svg>
              </button>
            </span>
            <input 
              type="text" 
              id={`quantity-${product.id}`} 
              name="quantity" 
              className="form-control input-number" 
              value={quantity}
              readOnly
            />
            <span className="input-group-btn">
              <button 
                type="button" 
                className="quantity-right-plus btn btn-success btn-number" 
                data-type="plus"
                onClick={handlePlus}
              >
                <svg width="16" height="16">
                  <use href="#plus"></use>
                </svg>
              </button>
            </span>
          </div>
          <button 
            className={`nav-link btn ${showAdded ? 'text-success' : ''}`}
            onClick={handleAddToCart}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px' }}
            title={showAdded ? 'Added!' : 'Add to Cart'}
          >
            {showAdded ? (
              <svg width="20" height="20" className="text-success">
                <use href="#check"></use>
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24">
                <use href="#cart"></use>
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}