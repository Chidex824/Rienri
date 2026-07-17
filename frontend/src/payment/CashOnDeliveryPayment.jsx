import { useState } from 'react';
import api from '../api/axios';
import './CashOnDeliveryPayment.css';

export default function CashOnDeliveryPayment({ onSuccess, onBack }) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [agreed, setAgreed] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsProcessing(true)
    
    // Simulate COD confirmation
    setTimeout(() => {
      setIsProcessing(false)
      onSuccess()
    }, 1500)
  }

  return (
    <div className="cod-payment p-4">
      <div className="text-center mb-4">
        <div className="bg-warning text-dark rounded-circle d-inline-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px' }}>
          <svg width="30" height="30" viewBox="0 0 24 24">
            <use href="#cash"></use>
          </svg>
        </div>
        <h5 className="mt-3">Cash on Delivery</h5>
        <p className="text-muted small">Pay when you receive your order</p>
      </div>

      <div className="cod-info p-3 bg-light rounded-3 mb-4">
        <h6 className="mb-3">How it works</h6>
        <ul className="list-unstyled small">
          <li className="mb-2">✓ Order will be delivered to your address</li>
          <li className="mb-2">✓ Pay with cash or card on delivery</li>
          <li className="mb-2">✓ Inspect your items before payment</li>
          <li className="mb-0">✓ Easy returns if not satisfied</li>
        </ul>
      </div>

      <div className="alert alert-warning rounded-3">
        <small>
          <strong>Note:</strong> Please ensure someone is available to receive the delivery. 
          If you're not available, the delivery may be rescheduled.
        </small>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-check mb-3">
          <input 
            type="checkbox" 
            className="form-check-input" 
            id="agreeCOD"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            required
          />
          <label className="form-check-label" htmlFor="agreeCOD">
            I agree to pay for this order upon delivery
          </label>
        </div>

        <div className="d-flex gap-3 mt-4">
          <button type="button" className="btn btn-outline-secondary rounded-3 flex-fill" onClick={onBack}>
            ← Back
          </button>
          <button type="submit" className="btn btn-warning rounded-3 flex-fill" disabled={isProcessing || !agreed}>
            {isProcessing ? (
              <>
                <span className="spinner-border spinner-border-sm me-2"></span>
                Confirming...
              </>
            ) : (
              'Confirm Order'
            )}
          </button>
        </div>
      </form>

      <div className="text-center mt-4">
        <p className="small text-muted">
          📦 Free shipping on orders over ₦5,000
        </p>
      </div>
    </div>
  )
}