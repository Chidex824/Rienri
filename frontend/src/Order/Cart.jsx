import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import './Cart.css'

// Shared cart state
let cartItems = []
const cartListeners = new Set()

const notifyCartChange = () => {
  cartListeners.forEach(fn => fn([...cartItems]))
}

export const addToCart = (product, quantity = 1) => {
  const existingIndex = cartItems.findIndex(item => item.id === product.id)
  if (existingIndex >= 0) {
    cartItems[existingIndex].quantity += quantity
  } else {
    cartItems.push({
      id: product.id,
      name: product.name,
      image: product.image,
      price: product.price,
      quantity,
      unit: product.units
    })
  }
  notifyCartChange()
}

export const removeFromCart = (id) => {
  cartItems = cartItems.filter(item => item.id !== id)
  notifyCartChange()
}

export const clearCart = () => {
  cartItems = []
  notifyCartChange()
}

export const getCartItems = () => [...cartItems]

export const subscribeToCart = (listener) => {
  cartListeners.add(listener)
  return () => cartListeners.delete(listener)
}

export default function Cart() {
  const [cartItems, setCartItems] = useState(() => getCartItems())

  useEffect(() => {
    // Subscribe to cart changes
    const unsubscribe = subscribeToCart(setCartItems)
    return () => unsubscribe()
  }, [])

  const updateQuantity = (id, delta) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      ).filter(item => item.quantity > 0)
    )
  }

  const removeItem = (id) => {
    setCartItems(items => items.filter(item => item.id !== id))
  }

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const shipping = subtotal > 5000 ? 0 : 500
  const total = subtotal + shipping

  if (cartItems.length === 0) {
    return (
      <div className="cart-page py-5">
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-md-6 text-center">
              <div className="empty-cart py-5">
                <svg width="80" height="80" className="text-muted mb-4">
                  <use href="#cart"></use>
                </svg>
                <h3>Your cart is empty</h3>
                <p className="text-muted">Looks like you haven't added anything to your cart yet.</p>
                <Link to="/" className="btn btn-primary rounded-3 px-4 py-2">
                  Start Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="cart-page py-4">
      <div className="container-fluid">
        <div className="row">
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm rounded-4 p-3 mb-4">
              <h4 className="mb-4">Shopping Cart ({cartItems.length} items)</h4>
              
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item d-flex align-items-center py-3 border-bottom">
                  <div className="cart-item-image me-3">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="img-fluid rounded"
                      style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                    />
                  </div>
                  <div className="cart-item-details flex-grow-1">
                    <h5 className="mb-1">{item.name}</h5>
                    <p className="text-muted small mb-2">{item.unit}</p>
                    <span className="fw-bold text-primary">₦{item.price.toLocaleString()}</span>
                  </div>
                  <div className="cart-item-quantity d-flex align-items-center me-4">
                    <button 
                      className="btn btn-sm btn-outline-secondary rounded-0"
                      onClick={() => updateQuantity(item.id, -1)}
                    >
                      -
                    </button>
                    <span className="px-3">{item.quantity}</span>
                    <button 
                      className="btn btn-sm btn-outline-secondary rounded-0"
                      onClick={() => updateQuantity(item.id, 1)}
                    >
                      +
                    </button>
                  </div>
                  <div className="cart-item-total me-4">
                    <span className="fw-bold">₦{(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                  <button 
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => removeItem(item.id)}
                  >
                    <svg width="16" height="16">
                      <use href="#trash"></use>
                    </svg>
                  </button>
                </div>
              ))}
            </div>
            
            <Link to="/" className="btn btn-outline-secondary rounded-3">
              ← Continue Shopping
            </Link>
          </div>

          <div className="col-lg-4">
            <div className="card border-0 shadow-sm rounded-4 p-4">
              <h4 className="mb-4">Order Summary</h4>
              
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Subtotal</span>
                <span className="fw-semibold">₦{subtotal.toLocaleString()}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Shipping</span>
                <span className="fw-semibold">
                  {shipping === 0 ? 'Free' : `₦${shipping.toLocaleString()}`}
                </span>
              </div>
              {shipping > 0 && (
                <p className="small text-success mb-3">
                  Free shipping on orders over ₦5,000!
                </p>
              )}
              <hr />
              <div className="d-flex justify-content-between mb-4">
                <span className="fw-bold">Total</span>
                <span className="fw-bold text-primary h5">₦{total.toLocaleString()}</span>
              </div>

              <Link to="/checkout" className="btn btn-primary w-100 py-2 rounded-3">
                Proceed to Checkout
              </Link>

              <div className="mt-4">
                <p className="small text-muted mb-2">We accept:</p>
                <div className="d-flex gap-2">
                  <span className="badge bg-light text-dark border">Visa</span>
                  <span className="badge bg-light text-dark border">Mastercard</span>
                  <span className="badge bg-light text-dark border">Paystack</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}