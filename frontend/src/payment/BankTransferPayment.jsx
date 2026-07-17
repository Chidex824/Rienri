import { useState, useEffect } from 'react';
import api from '../api/axios';
import './BankTransferPayment.css';

export default function BankTransferPayment({ amount, onSuccess, onBack }) {
  const [step, setStep] = useState('details') // details -> upload -> confirmed
  const [isProcessing, setIsProcessing] = useState(false)
  const [uploadedProof, setUploadedProof] = useState(null)
  const [countdown, setCountdown] = useState(5)

  // Mock bank details
  const bankDetails = {
    bankName: 'Guaranty Trust Bank (GTBank)',
    accountName: 'GroceryHub Online Store',
    accountNumber: '0123456789',
    amount: amount || 0
  }

  // Auto-confirm payment after countdown
  useEffect(() => {
    if (step === 'uploading' && uploadedProof) {
      const timer = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(timer)
            // Auto confirm payment
            handleAutoConfirm()
            return 0
          }
          return prev - 1
        })
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [step, uploadedProof])

  const handleAutoConfirm = () => {
    setIsProcessing(true)
    // Simulate payment verification
    setTimeout(() => {
      setIsProcessing(false)
      setStep('confirmed')
      onSuccess()
    }, 2000)
  }

  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      setUploadedProof(file.name)
      setStep('uploading')
    }
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    alert('Copied to clipboard!')
  }

  return (
    <div className="bank-transfer-payment p-4">
      <div className="text-center mb-4">
        <div className="bg-success text-white rounded-circle d-inline-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px' }}>
          <svg width="30" height="30" viewBox="0 0 24 24">
            <use href="#bank"></use>
          </svg>
        </div>
        <h5 className="mt-3">Bank Transfer</h5>
        <p className="text-muted small">Make payment before placing your order</p>
      </div>

      {step === 'details' && (
        <>
          <div className="bank-details p-3 bg-light rounded-3 mb-4">
            <h6 className="mb-3">Transfer Details</h6>
            <div className="row">
              <div className="col-6 mb-2">
                <span className="text-muted small">Bank:</span>
                <p className="mb-0 fw-semibold">{bankDetails.bankName}</p>
              </div>
              <div className="col-6 mb-2">
                <span className="text-muted small">Account Name:</span>
                <p className="mb-0 fw-semibold">{bankDetails.accountName}</p>
              </div>
              <div className="col-12 mb-2">
                <span className="text-muted small">Account Number:</span>
                <div className="d-flex align-items-center">
                  <p className="mb-0 fw-bold fs-4">{bankDetails.accountNumber}</p>
                  <button 
                    className="btn btn-sm btn-outline-primary ms-2"
                    onClick={() => copyToClipboard(bankDetails.accountNumber)}
                  >
                    Copy
                  </button>
                </div>
              </div>
              <div className="col-12">
                <span className="text-muted small">Amount:</span>
                <p className="mb-0 fw-bold fs-4 text-primary">₦{Number(amount).toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="alert alert-warning rounded-3">
            <small>
              <strong>Important:</strong><br/>
              • Transfer exactly ₦{Number(amount).toLocaleString()} to the account above<br/>
              • Upload your payment receipt as proof<br/>
              • Payment will be automatically confirmed
            </small>
          </div>

          <div className="d-flex gap-3 mt-4">
            <button type="button" className="btn btn-outline-secondary rounded-3 flex-fill" onClick={onBack}>
              ← Back
            </button>
          </div>
        </>
      )}

      {step !== 'details' && (
        <form>
          <div className="mb-3">
            <label className="form-label">Upload Payment Proof</label>
            <input 
              type="file" 
              className="form-control rounded-3"
              accept="image/*,.pdf"
              onChange={handleFileUpload}
              disabled={step === 'confirmed'}
            />
            {uploadedProof && (
              <small className="text-success mt-1 d-block">✓ {uploadedProof}</small>
            )}
          </div>

          {step === 'uploading' && uploadedProof && (
            <div className="text-center py-3">
              <div className="spinner-border text-primary mb-3" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mb-2">Verifying payment...</p>
              <p className="text-muted small">Auto-confirming in {countdown} seconds</p>
            </div>
          )}

          {step === 'confirmed' && (
            <div className="text-center py-3">
              <div className="text-success mb-3">
                <svg width="64" height="64" viewBox="0 0 24 24">
                  <use href="#check-circle"></use>
                </svg>
              </div>
              <h5 className="text-success">Payment Confirmed!</h5>
              <p className="text-muted small">Your payment has been verified successfully.</p>
            </div>
          )}

          <div className="d-flex gap-3 mt-4">
            {step !== 'confirmed' && (
              <>
                <button 
                  type="button" 
                  className="btn btn-outline-secondary rounded-3 flex-fill" 
                  onClick={() => { setStep('details'); setUploadedProof(null); }}
                  disabled={isProcessing}
                >
                  ← Back
                </button>
                <button 
                  type="button" 
                  className="btn btn-success rounded-3 flex-fill" 
                  onClick={handleAutoConfirm}
                  disabled={!uploadedProof || isProcessing}
                >
                  {isProcessing ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2"></span>
                      Verifying...
                    </>
                  ) : (
                    'I Have Paid'
                  )}
                </button>
              </>
            )}
            {step === 'confirmed' && (
              <button 
                type="button" 
                className="btn btn-primary rounded-3 w-100" 
                onClick={onSuccess}
              >
                Continue to Order
              </button>
            )}
          </div>
        </form>
      )}

      <div className="text-center mt-4">
        <p className="small text-muted">
          💡 Payment is verified automatically within seconds
        </p>
      </div>
    </div>
  )
}