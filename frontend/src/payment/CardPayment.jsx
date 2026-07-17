import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import './CardPayment.css';

export default function CardPayment({ onSuccess, onBack }) {
  const navigate = useNavigate()
  const [isProcessing, setIsProcessing] = useState(false)
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    cardholderName: '',
    expiryDate: '',
    cvv: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsProcessing(true)
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false)
      onSuccess()
    }, 2000)
  }

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
    const matches = v.match(/\d{4,16}/g)
    const match = matches && matches[0] || ''
    const parts = []
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4))
    }
    return parts.length ? parts.join(' ') : value
  }

  const formatExpiryDate = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4)
    }
    return v
  }

  return (
    <div className="card-payment p-4">
      <div className="text-center mb-4">
        <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px' }}>
          <svg width="30" height="30" viewBox="0 0 24 24">
            <use href="#credit-card"></use>
          </svg>
        </div>
        <h5 className="mt-3">Credit/Debit Card</h5>
        <p className="text-muted small">Pay securely with Visa, Mastercard, or Verve</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Card Number</label>
          <input 
            type="text" 
            className="form-control rounded-3"
            placeholder="1234 5678 9012 3456"
            value={cardDetails.cardNumber}
            onChange={(e) => setCardDetails({...cardDetails, cardNumber: formatCardNumber(e.target.value)})}
            maxLength="19"
            required
          />
        </div>
        
        <div className="mb-3">
          <label className="form-label">Cardholder Name</label>
          <input 
            type="text" 
            className="form-control rounded-3"
            placeholder="JOHN DOE"
            value={cardDetails.cardholderName}
            onChange={(e) => setCardDetails({...cardDetails, cardholderName: e.target.value.toUpperCase()})}
            required
          />
        </div>
        
        <div className="row">
          <div className="col-6 mb-3">
            <label className="form-label">Expiry Date</label>
            <input 
              type="text" 
              className="form-control rounded-3"
              placeholder="MM/YY"
              value={cardDetails.expiryDate}
              onChange={(e) => setCardDetails({...cardDetails, expiryDate: formatExpiryDate(e.target.value)})}
              maxLength="5"
              required
            />
          </div>
          <div className="col-6 mb-3">
            <label className="form-label">CVV</label>
            <input 
              type="text" 
              className="form-control rounded-3"
              placeholder="123"
              value={cardDetails.cvv}
              onChange={(e) => setCardDetails({...cardDetails, cvv: e.target.value.replace(/[^0-9]/g, '')})}
              maxLength="4"
              required
            />
          </div>
        </div>

        <div className="d-flex gap-3 mt-4">
          <button type="button" className="btn btn-outline-secondary rounded-3 flex-fill" onClick={onBack}>
            ← Back
          </button>
          <button type="submit" className="btn btn-primary rounded-3 flex-fill" disabled={isProcessing}>
            {isProcessing ? (
              <>
                <span className="spinner-border spinner-border-sm me-2"></span>
                Processing...
              </>
            ) : (
              'Pay Now'
            )}
          </button>
        </div>
      </form>

      <div className="text-center mt-4">
        <p className="small text-muted">
          🔒 Your payment is secured with 256-bit SSL encryption
        </p>
        <div className="d-flex justify-content-center gap-2">
          <span className="badge bg-light text-dark border">Visa</span>
          <span className="badge bg-light text-dark border">Mastercard</span>
          <span className="badge bg-light text-dark border">Verve</span>
        </div>
      </div>
    </div>
  )
}