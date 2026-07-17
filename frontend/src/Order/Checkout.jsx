import { useState, useEffect } from 'react';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import { getCartItems, subscribeToCart, clearCart } from './Cart';
import { addOrderNotification } from '../data/notifications';
import { addOrder } from '../data/orders';
import BankTransferPayment from '../payment/BankTransferPayment';
import CardPayment from '../payment/CardPayment';
import CashOnDeliveryPayment from '../payment/CashOnDeliveryPayment';
import api from '../api/axios';
import './Checkout.css';

// Generate unique order ID
const generateOrderId = () => {
  return 'GH' + Math.floor(1000 + Math.random() * 9000)
}

export default function Checkout() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1) // 1: Shipping, 2: Payment, 3: Review
  const [cartItems, setCartItems] = useState(() => getCartItems())
  const [bankPaymentConfirmed, setBankPaymentConfirmed] = useState(false)
  
  useEffect(() => {
    const unsubscribe = subscribeToCart(setCartItems)
    return () => unsubscribe()
  }, [])
  
  const [shippingInfo, setShippingInfo] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    notes: ''
  })

  const [paymentMethod, setPaymentMethod] = useState('card')
  const [isProcessing, setIsProcessing] = useState(false)

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const shipping = subtotal > 5000 ? 0 : 500
  const total = subtotal + shipping

  const handleShippingSubmit = (e) => {
    e.preventDefault()
    setStep(2)
  }

  const handlePaymentSubmit = (e) => {
    e.preventDefault()
    // For bank transfer, require payment confirmation first
    if (paymentMethod === 'bank' && !bankPaymentConfirmed) {
      alert('Please complete your bank transfer payment first')
      return
    }
    setStep(3)
  }

  const handleBankPaymentSuccess = () => {
    setBankPaymentConfirmed(true)
    setStep(3)
  }

  const handleCardPaymentSuccess = () => {
    setStep(3)
  }

  const handleCODPaymentSuccess = () => {
    setStep(3)
  }

  const handlePaymentSuccess = () => {
    const orderId = generateOrderId()
    
    // Add order to orders list
    addOrder({
      orderId,
      items: cartItems,
      subtotal,
      shipping,
      total,
      shippingInfo,
      paymentMethod,
      status: 'processing'
    })
    
    // Add notification
    addOrderNotification(orderId, cartItems, total)
    
    // Clear cart
    clearCart()
    
    // Navigate to profile
    navigate('/profile?order=' + orderId)
  }

  const handlePlaceOrder = () => {
    setIsProcessing(true)
    // Simulate processing
    setTimeout(() => {
      setIsProcessing(false)
      handlePaymentSuccess()
    }, 2000)
  }

  if (cartItems.length === 0) {
    return <Navigate to="/cart" replace />
  }

  return (
    <div className="checkout-page py-5">
      <div className="container-fluid">
        {/* Progress Steps */}
        <div className="checkout-progress mb-5">
          <div className="d-flex justify-content-center align-items-center">
            <div className={`step d-flex align-items-center ${step >= 1 ? 'active' : ''}`}>
              <div className={`step-circle rounded-circle d-flex align-items-center justify-content-center ${step >= 1 ? 'bg-primary text-white' : 'bg-light text-muted'}`} style={{ width: '40px', height: '40px' }}>
                {step > 1 ? '✓' : '1'}
              </div>
              <span className="ms-2 d-none d-md-inline">Shipping</span>
            </div>
            <div className={`step-line ${step >= 2 ? 'bg-primary' : 'bg-light'}`} style={{ width: '100px', height: '3px' }}></div>
            <div className={`step d-flex align-items-center ${step >= 2 ? 'active' : ''}`}>
              <div className={`step-circle rounded-circle d-flex align-items-center justify-content-center ${step >= 2 ? 'bg-primary text-white' : 'bg-light text-muted'}`} style={{ width: '40px', height: '40px' }}>
                {step > 2 ? '✓' : '2'}
              </div>
              <span className="ms-2 d-none d-md-inline">Payment</span>
            </div>
            <div className={`step-line ${step >= 3 ? 'bg-primary' : 'bg-light'}`} style={{ width: '100px', height: '3px' }}></div>
            <div className={`step d-flex align-items-center ${step >= 3 ? 'active' : ''}`}>
              <div className={`step-circle rounded-circle d-flex align-items-center justify-content-center ${step >= 3 ? 'bg-primary text-white' : 'bg-light text-muted'}`} style={{ width: '40px', height: '40px' }}>3</div>
              <span className="ms-2 d-none d-md-inline">Review</span>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-8">
            {/* Step 1: Shipping Information */}
            {step === 1 && (
              <div className="card border-0 shadow-sm rounded-4 p-4">
                <h4 className="mb-4">📦 Shipping Information</h4>
                <form onSubmit={handleShippingSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label">Full Name *</label>
                      <input 
                        type="text" 
                        className="form-control rounded-3" 
                        name="fullName"
                        value={shippingInfo.fullName}
                        onChange={(e) => setShippingInfo({...shippingInfo, fullName: e.target.value})}
                        required
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Email *</label>
                      <input 
                        type="email" 
                        className="form-control rounded-3" 
                        name="email"
                        value={shippingInfo.email}
                        onChange={(e) => setShippingInfo({...shippingInfo, email: e.target.value})}
                        required
                        placeholder="john@example.com"
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Phone Number *</label>
                      <input 
                        type="tel" 
                        className="form-control rounded-3" 
                        name="phone"
                        value={shippingInfo.phone}
                        onChange={(e) => setShippingInfo({...shippingInfo, phone: e.target.value})}
                        required
                        placeholder="+234 800 123 4567"
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label">Delivery Address *</label>
                      <input 
                        type="text" 
                        className="form-control rounded-3" 
                        name="address"
                        value={shippingInfo.address}
                        onChange={(e) => setShippingInfo({...shippingInfo, address: e.target.value})}
                        required
                        placeholder="123 Main Street, Lagos"
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">City *</label>
                      <input 
                        type="text" 
                        className="form-control rounded-3" 
                        name="city"
                        value={shippingInfo.city}
                        onChange={(e) => setShippingInfo({...shippingInfo, city: e.target.value})}
                        required
                        placeholder="Lagos"
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">State *</label>
                      <input 
                        type="text" 
                        className="form-control rounded-3" 
                        name="state"
                        value={shippingInfo.state}
                        onChange={(e) => setShippingInfo({...shippingInfo, state: e.target.value})}
                        required
                        placeholder="Lagos"
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label">Order Notes (Optional)</label>
                      <textarea 
                        className="form-control rounded-3" 
                        rows="2"
                        name="notes"
                        value={shippingInfo.notes}
                        onChange={(e) => setShippingInfo({...shippingInfo, notes: e.target.value})}
                        placeholder="Any special delivery instructions..."
                      ></textarea>
                    </div>
                  </div>
                  <div className="d-flex justify-content-between mt-4">
                    <Link to="/cart" className="btn btn-outline-secondary rounded-3">← Back to Cart</Link>
                    <button type="submit" className="btn btn-primary btn-lg rounded-3">
                      Continue to Payment →
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Step 2: Payment Method */}
            {step === 2 && (
              <div className="card border-0 shadow-sm rounded-4 p-4">
                <h4 className="mb-4">💳 Payment Method</h4>
                
                {/* Show payment component for each method */}
                {paymentMethod === 'bank' && (
                  <BankTransferPayment 
                    amount={total} 
                    onSuccess={handleBankPaymentSuccess}
                    onBack={() => setStep(1)}
                  />
                )}

                {paymentMethod === 'card' && (
                  <CardPayment 
                    onSuccess={handleCardPaymentSuccess}
                    onBack={() => setStep(1)}
                  />
                )}

                {paymentMethod === 'cod' && (
                  <CashOnDeliveryPayment 
                    onSuccess={handleCODPaymentSuccess}
                    onBack={() => setStep(1)}
                  />
                )}

                {/* Payment method selection (if not showing component) */}
                {(!bankPaymentConfirmed || paymentMethod !== 'bank') && (
                  <div className="payment-options mb-4">
                    {[
                      { id: 'card', label: 'Credit/Debit Card', icon: '💳', desc: 'Pay securely with Visa, Mastercard' },
                      { id: 'bank', label: 'Bank Transfer', icon: '🏦', desc: 'Transfer directly from your bank' },
                      { id: 'cod', label: 'Cash on Delivery', icon: '💵', desc: 'Pay when you receive your order' }
                    ].map((option) => (
                      <div 
                        key={option.id}
                        className={`form-check mb-3 p-3 border rounded-3 ${paymentMethod === option.id ? 'border-primary bg-light' : ''}`}
                        style={{ cursor: 'pointer' }}
                        onClick={() => { setPaymentMethod(option.id); setBankPaymentConfirmed(false); }}
                      >
                        <input 
                          className="form-check-input" 
                          type="radio" 
                          name="payment" 
                          id={option.id}
                          checked={paymentMethod === option.id}
                          onChange={() => { setPaymentMethod(option.id); setBankPaymentConfirmed(false); }}
                        />
                        <label className="form-check-label w-100" htmlFor={option.id}>
                          <div className="d-flex align-items-center">
                            <span className="fs-4 me-3">{option.icon}</span>
                            <div>
                              <strong>{option.label}</strong>
                              <p className="mb-0 small text-muted">{option.desc}</p>
                            </div>
                          </div>
                        </label>
                      </div>
                    ))}
                  </div>
                )}

                {paymentMethod !== 'bank' && (
                  <div className="d-flex justify-content-between mt-4">
                    <button type="button" className="btn btn-outline-secondary rounded-3" onClick={() => setStep(1)}>
                      ← Back
                    </button>
                    <button type="button" className="btn btn-primary btn-lg rounded-3" onClick={handlePaymentSubmit}>
                      Review Order →
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Step 3: Review Order */}
            {step === 3 && (
              <div className="card border-0 shadow-sm rounded-4 p-4">
                <h4 className="mb-4">✅ Review Your Order</h4>
                
                <div className="mb-4">
                  <h6 className="text-muted mb-2">📍 Shipping Address</h6>
                  <div className="p-3 bg-light rounded-3">
                    <p className="mb-1"><strong>{shippingInfo.fullName}</strong></p>
                    <p className="mb-1">{shippingInfo.address}</p>
                    <p className="mb-1">{shippingInfo.city}, {shippingInfo.state}</p>
                    <p className="mb-0">{shippingInfo.phone}</p>
                  </div>
                </div>

                <div className="mb-4">
                  <h6 className="text-muted mb-2">💳 Payment Method</h6>
                  <div className="p-3 bg-light rounded-3">
                    <p className="mb-0 text-capitalize">
                      {paymentMethod === 'cod' ? '💵 Cash on Delivery' : 
                       paymentMethod === 'card' ? '💳 Credit/Debit Card' : '🏦 Bank Transfer'}
                    </p>
                  </div>
                </div>

                <div className="mb-4">
                  <h6 className="text-muted mb-2">🛒 Order Items</h6>
                  {cartItems.map(item => (
                    <div key={item.id} className="d-flex justify-content-between py-2 border-bottom">
                      <div className="d-flex align-items-center">
                        <img src={item.image} alt={item.name} className="rounded me-2" style={{ width: '40px', height: '40px', objectFit: 'cover' }} />
                        <span>{item.name} × {item.quantity}</span>
                      </div>
                      <span className="fw-bold">₦{(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>

                <div className="d-flex justify-content-between mt-4">
                  <button className="btn btn-outline-secondary rounded-3" onClick={() => setStep(2)}>
                    ← Back
                  </button>
                  <button 
                    className="btn btn-success btn-lg rounded-3" 
                    onClick={handlePlaceOrder}
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Processing...
                      </>
                    ) : (
                      `Place Order (₦${total.toLocaleString()})`
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="col-lg-4">
            <div className="card border-0 shadow-sm rounded-4 p-4 sticky-top" style={{ top: '20px' }}>
              <h5 className="mb-3">Order Summary</h5>
              
              {cartItems.map(item => (
                <div key={item.id} className="d-flex align-items-center mb-3">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="rounded me-3" 
                    style={{ width: '50px', height: '50px', objectFit: 'cover' }} 
                  />
                  <div className="flex-grow-1">
                    <p className="mb-0 small fw-semibold">{item.name}</p>
                    <p className="mb-0 text-muted small">× {item.quantity}</p>
                  </div>
                  <span className="fw-bold">₦{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
              
              <hr />
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Subtotal</span>
                <span>₦{subtotal.toLocaleString()}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Shipping</span>
                <span className={shipping === 0 ? 'text-success' : ''}>
                  {shipping === 0 ? 'Free' : `₦${shipping.toLocaleString()}`}
                </span>
              </div>
              {shipping === 0 && (
                <p className="text-success small">🎉 You qualify for free shipping!</p>
              )}
              <hr />
              <div className="d-flex justify-content-between">
                <span className="fw-bold">Total</span>
                <span className="fw-bold text-primary h5">₦{total.toLocaleString()}</span>
              </div>

              <div className="mt-4 p-3 bg-light rounded-3">
                <p className="small text-muted mb-2">🔒 Secure Checkout</p>
                <p className="small text-muted mb-0">Your payment information is encrypted and secure.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}