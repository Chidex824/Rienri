import { useState } from 'react';
import './Newsletter.css'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle') // idle, loading, success, error
  const [message, setMessage] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!email) {
      setStatus('error')
      setMessage('Please enter your email address')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error')
      setMessage('Please enter a valid email address')
      return
    }

    setStatus('loading')

    // Simulate API call
    setTimeout(() => {
      setStatus('success')
      setMessage('🎉 Thank you for subscribing! You\'ll receive our latest deals and updates.')
      setEmail('')
    }, 1000)
  }

  return (
    <div className="newsletter-section py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card border-0 shadow-lg rounded-4 p-4 p-lg-5 text-center" 
                 style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
              <div className="newsletter-icon mb-3">
                <svg width="48" height="48" className="text-white">
                  <use href="#mail"></use>
                </svg>
              </div>
              <h3 className="text-white mb-2">Subscribe to Our Newsletter</h3>
              <p className="text-white-50 mb-4">
                Get the latest updates on new products and upcoming sales directly to your inbox.
              </p>
              
              <form onSubmit={handleSubmit} className="newsletter-form">
                <div className="input-group">
                  <input 
                    type="email" 
                    className="form-control form-control-lg rounded-start-3 border-0"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={status === 'loading' || status === 'success'}
                  />
                  <button 
                    className="btn btn-light btn-lg rounded-end-3 px-4"
                    type="submit"
                    disabled={status === 'loading' || status === 'success'}
                  >
                    {status === 'loading' ? (
                      <span className="spinner-border spinner-border-sm"></span>
                    ) : status === 'success' ? (
                      'Subscribed!'
                    ) : (
                      'Subscribe'
                    )}
                  </button>
                </div>
              </form>

              {message && (
                <div className={`alert mt-3 mb-0 ${status === 'success' ? 'alert-success' : 'alert-danger'}`} role="alert">
                  {message}
                </div>
              )}

              <p className="text-white-50 small mt-3 mb-0">
                By subscribing, you agree to our Privacy Policy. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Compact version for inline use
export function NewsletterCompact() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail('')
      setTimeout(() => setSubscribed(false), 3000)
    }
  }

  if (subscribed) {
    return (
      <div className="alert alert-success py-2 px-3 mb-0" role="alert">
        🎉 Thanks for subscribing!
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="d-flex gap-2">
      <input 
        type="email" 
        className="form-control form-control-sm rounded-3"
        placeholder="Your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <button type="submit" className="btn btn-primary btn-sm rounded-3">
        Subscribe
      </button>
    </form>
  )
}