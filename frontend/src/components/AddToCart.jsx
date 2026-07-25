import { useState, useEffect } from 'react'
import api from '../api/axios';
import './AddToCart.css'

// This component shows a toast notification when a product is added to cart
export default function AddToCartToast({ product, onClose }) {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false)
      onClose()
    }, 4000)

    return () => clearTimeout(timer)
  }, [onClose])

  if (!isVisible || !product) return null

  return (
    <div className="add-to-cart-toast position-fixed bottom-0 end-0 p-4" style={{ zIndex: 9999 }}>
      <div className="toast show" role="alert" aria-live="assertive" aria-atomic="true">
        <div className="toast-header bg-success text-white">
          <svg width="20" height="20" className="me-2">
            <use href="#check"></use>
          </svg>
          <strong className="me-auto">Added to Cart</strong>
          <button 
            type="button" 
            className="btn-close btn-close-white" 
            onClick={() => {
              setIsVisible(false)
              onClose()
            }}
          ></button>
        </div>
        <div className="toast-body d-flex align-items-center">
          <img 
            src={product.image} 
            alt={product.name} 
            className="img-fluid rounded me-3"
            style={{ width: '50px', height: '50px', objectFit: 'cover' }}
          />
          <div>
            <p className="mb-0 fw-semibold">{product.name}</p>
            <p className="mb-0 small text-muted">
              ₦{(product.price ?? 0).toLocaleString()} × {product.quantity || 1}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

// Hook to manage add to cart state
export function useAddToCart() {
  const [lastAddedProduct, setLastAddedProduct] = useState(null)

  const addToCart = (product, quantity = 1) => {
    setLastAddedProduct({
      ...product,
      quantity,
      timestamp: Date.now()
    })
  }

  const clearLastAdded = () => {
    setLastAddedProduct(null)
  }

  return { lastAddedProduct, addToCart, clearLastAdded }
}