import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Login.css';

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Login:', { email, password, rememberMe })
    // TODO: Connect to API
  }

  return (
    <div className="auth-page">
      <div className="container-fluid">
        <div className="row min-vh-100 align-items-center justify-content-center">
          <div className="col-md-5 col-lg-4">
            <div className="auth-card card border-0 shadow-lg rounded-4 p-4">
              <div className="text-center mb-4">
                <Link to="/">
                  <img src="/images/logo.png" alt="GroceryHub" className="img-fluid mb-3" style={{ maxWidth: '150px' }} />
                </Link>
                <h2 className="h4 fw-bold">Welcome Back</h2>
                <p className="text-muted">Sign in to your account</p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Email Address</label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="password" className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                  />
                </div>

                <div className="mb-3 d-flex justify-content-between align-items-center">
                  <div className="form-check">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id="rememberMe"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                    />
                    <label className="form-check-label" htmlFor="rememberMe">
                      Remember me
                    </label>
                  </div>
                  <Link to="/forgot-password" className="text-decoration-none small">
                    Forgot password?
                  </Link>
                </div>

                <button type="submit" className="btn btn-primary w-100 py-2 rounded-3">
                  Sign In
                </button>
              </form>

              <div className="text-center mt-4">
                <p className="mb-0">
                  Don't have an account?{' '}
                  <Link to="/signup" className="text-decoration-none fw-semibold">
                    Sign up
                  </Link>
                </p>
              </div>

              <div className="divider my-4">
                <span className="text-muted small">or continue with</span>
              </div>

              <div className="d-flex gap-3">
                <button className="btn btn-outline-secondary flex-fill rounded-3">
                  <svg width="20" height="20" className="me-2">
                    <use href="#google-icon"></use>
                  </svg>
                  Google
                </button>
                <button className="btn btn-outline-secondary flex-fill rounded-3">
                  <svg width="20" height="20" className="me-2">
                    <use href="#facebook-icon"></use>
                  </svg>
                  Facebook
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}