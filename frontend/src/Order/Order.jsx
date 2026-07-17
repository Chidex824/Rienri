import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import api from '../api/axios';
import './Order.css';

// Mock auth & cart
const useAuth = () => ({ isLoggedIn: true, user: { name: 'John Doe' } })

const initialCartItems = [
  { id: 1, name: 'Fresh Bananas', image: '/images/thumb-bananas.png', price: 800, quantity: 2, unit: '1000 Units' },
  { id: 3, name: 'Cucumber', image: '/images/thumb-cucumber.png', price: 100, quantity: 1, unit: '1000 Units' },
  { id: 4, name: 'Pineapple', image: '/images/pineapple.png', price: 1000, quantity: 1, unit: '10 Units' }
]

export default function Order() {
  const { isLoggedIn } = useAuth()
  const [cartItems] = useState(initialCartItems)
  const [step, setStep] = useState(1) // 1: Shipping, 2: Payment, 3: Confirm
  
  const [shippingInfo, setShippingInfo] = useState({
    fullName: 'John Doe',
    address: '123 Main Street',
    city: 'Lagos',
    state: 'Lagos',
    phone: '+234 800 123 4567',
    notes: ''
  })

  const [paymentMethod, setPaymentMethod] = useState('card')

  if (!isLoggedIn) return <Navigate to="/login" replace />

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const shipping = subtotal > 5000 ? 0 : 500
  const total = subtotal + shipping

  const handleShippingSubmit = (e) => {
    e.preventDefault()
    setStep(2)
  }

  const handlePaymentSubmit = (e) => {
    e.preventDefault()
    setStep(3)
  }

  const handlePlaceOrder = () => {
    // TODO: Process order
    alert('Order placed successfully! Order #4523')
    window.location.href = '/profile'
  }

  return (
    <div className="order-page py-5">
      <div className="container-fluid">
        {/* Progress Steps */}
        <div className="order-progress mb-5">
          <div className="d-flex justify-content-center">
            <div className={`step ${step >= 1 ? 'active' : ''}`}>
              <div className="step-circle">1</div>
              <span>Shipping</span>
            </div>
            <div className="step-line"></div>
            <div className={`step ${step >= 2 ? 'active' : ''}`}>
              <div className="step-circle">2</div>
              <span>Payment</span>
            </div>
            <div className="step-line"></div>
            <div className={`step ${step >= 3 ? 'active' : ''}`}>
              <div className="step-circle">3</div>
              <span>Confirm</span>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-8">
            {/* Step 1: Shipping */}
            {step === 1 && (
              <div className="card border-0 shadow-sm rounded-4 p-4">
                <h4 className="mb-4">Shipping Information</h4>
                <form onSubmit={handleShippingSubmit}>
                  <div className="row g-3">
                    <div className="col-12">
                      <label className="form-label">Full Name</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        value={shippingInfo.fullName}
                        onChange={(e) => setShippingInfo({...shippingInfo, fullName: e.target.value})}
                        required
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label">Address</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        value={shippingInfo.address}
                        onChange={(e) => setShippingInfo({...shippingInfo, address: e.target.value})}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">City</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        value={shippingInfo.city}
                        onChange={(e) => setShippingInfo({...shippingInfo, city: e.target.value})}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">State</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        value={shippingInfo.state}
                        onChange={(e) => setShippingInfo({...shippingInfo, state: e.target.value})}
                        required
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label">Phone Number</label>
                      <input 
                        type="tel" 
                        className="form-control" 
                        value={shippingInfo.phone}
                        onChange={(e) => setShippingInfo({...shippingInfo, phone: e.target.value})}
                        required
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label">Order Notes (Optional)</label>
                      <textarea 
                        className="form-control" 
                        rows="3"
                        value={shippingInfo.notes}
                        onChange={(e) => setShippingInfo({...shippingInfo, notes: e.target.value})}
                      ></textarea>
                    </div>
                  </div>
                  <button type="submit" className="btn btn-primary btn-lg rounded-3 mt-4">
                    Continue to Payment
                  </button>
                </form>
              </div>
            )}

            {/* Step 2: Payment */}
            {step === 2 && (
              <div className="card border-0 shadow-sm rounded-4 p-4">
                <h4 className="mb-4">Payment Method</h4>
                <form onSubmit={handlePaymentSubmit}>
                  <div className="payment-options mb-4">
                    <div className="form-check mb-3 p-3 border rounded-3">
                      <input 
                        className="form-check-input" 
                        type="radio" 
                        name="payment" 
                        id="card" 
                        checked={paymentMethod === 'card'}
                        onChange={() => setPaymentMethod('card')}
                      />
                      <label className="form-check-label w-100" htmlFor="card">
                        <div className="d-flex align-items-center">
                          <svg width="24" height="24" className="me-3">
                            <use href="#credit-card"></use>
                          </svg>
                          <span>Pay with Card (Visa, Mastercard)</span>
                        </div>
                      </label>
                    </div>
                    <div className="form-check mb-3 p-3 border rounded-3">
                      <input 
                        className="form-check-input" 
                        type="radio" 
                        name="payment" 
                        id="bank" 
                        checked={paymentMethod === 'bank'}
                        onChange={() => setPaymentMethod('bank')}
                      />
                      <label className="form-check-label w-100" htmlFor="bank">
                        <div className="d-flex align-items-center">
                          <svg width="24" height="24" className="me-3">
                            <use href="#bank"></use>
                          </svg>
                          <span>Bank Transfer</span>
                        </div>
                      </label>
                    </div>
                    <div className="form-check p-3 border rounded-3">
                      <input 
                        className="form-check-input" 
                        type="radio" 
                        name="payment" 
                        id="cod" 
                        checked={paymentMethod === 'cod'}
                        onChange={() => setPaymentMethod('cod')}
                      />
                      <label className="form-check-label w-100" htmlFor="cod">
                        <div className="d-flex align-items-center">
                          <svg width="24" height="24" className="me-3">
                            <use href="#cash"></use>
                          </svg>
                          <span>Cash on Delivery</span>
                        </div>
                      </label>
                    </div>
                  </div>
                  
                  {paymentMethod === 'card' && (
                    <div className="card-details p-3 bg-light rounded-3 mb-4">
                      <div className="row g-3">
                        <div className="col-12">
                          <label className="form-label">Card Number</label>
                          <input type="text" className="form-control" placeholder="1234 5678 9012 3456" />
                        </div>
                        <div className="col-md-6">
                          <label className="form-label">Expiry Date</label>
                          <input type="text" className="form-control" placeholder="MM/YY" />
                        </div>
                        <div className="col-md-6">
                          <label className="form-label">CVV</label>
                          <input type="text" className="form-control" placeholder="123" />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="d-flex gap-3">
                    <button type="button" className="btn btn-outline-secondary rounded-3" onClick={() => setStep(1)}>
                      Back
                    </button>
                    <button type="submit" className="btn btn-primary btn-lg rounded-3">
                      Review Order
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Step 3: Confirmation */}
            {step === 3 && (
              <div className="card border-0 shadow-sm rounded-4 p-4">
                <h4 className="mb-4">Order Confirmation</h4>
                
                <div className="mb-4">
                  <h6 className="text-muted mb-2">Shipping Address</h6>
                  <p className="mb-0">{shippingInfo.fullName}</p>
                  <p className="mb-0">{shippingInfo.address}, {shippingInfo.city}, {shippingInfo.state}</p>
                  <p className="mb-0">{shippingInfo.phone}</p>
                </div>

                <div className="mb-4">
                  <h6 className="text-muted mb-2">Payment Method</h6>
                  <p className="mb-0 text-capitalize">{paymentMethod === 'cod' ? 'Cash on Delivery' : paymentMethod === 'card' ? 'Credit/Debit Card' : 'Bank Transfer'}</p>
                </div>

                <div className="mb-4">
                  <h6 className="text-muted mb-2">Order Items</h6>
                  {cartItems.map(item => (
                    <div key={item.id} className="d-flex justify-content-between py-2 border-bottom">
                      <span>{item.name} × {item.quantity}</span>
                      <span>₦{(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>

                <div className="d-flex gap-3">
                  <button className="btn btn-outline-secondary rounded-3" onClick={() => setStep(2)}>
                    Back
                  </button>
                  <button className="btn btn-success btn-lg rounded-3" onClick={handlePlaceOrder}>
                    Place Order (₦{total.toLocaleString()})
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="col-lg-4">
            <div className="card border-0 shadow-sm rounded-4 p-4">
              <h5 className="mb-3">Order Summary</h5>
              {cartItems.map(item => (
                <div key={item.id} className="d-flex align-items-center mb-3">
                  <img src={item.image} alt={item.name} className="rounded me-3" style={{ width: '50px', height: '50px', objectFit: 'cover' }} />
                  <div>
                    <p className="mb-0 small">{item.name}</p>
                    <p className="mb-0 text-muted small">× {item.quantity}</p>
                  </div>
                  <span className="ms-auto fw-bold">₦{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
              <hr />
              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal</span>
                <span>₦{subtotal.toLocaleString()}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : `₦${shipping}`}</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between">
                <span className="fw-bold">Total</span>
                <span className="fw-bold text-primary h5">₦{total.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}