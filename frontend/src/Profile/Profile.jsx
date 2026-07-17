import { useState, useEffect } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { getOrders, subscribeToOrders } from '../data/orders';
import api from '../api/axios';
import './Profile.css';

// Mock auth state - in real app, this would come from context/provider
const useAuth = () => {
  const isLoggedIn = true // Change to false to test logged out state
  const user = isLoggedIn ? { name: 'John Doe', email: 'john@example.com', avatar: '/images/avatar.png' } : null
  return { isLoggedIn, user }
}

const getStatusColor = (status) => {
  const colors = {
    processing: 'bg-warning',
    shipped: 'bg-info',
    delivered: 'bg-success',
    cancelled: 'bg-danger'
  }
  return colors[status] || 'bg-secondary'
}

const getStatusLabel = (status) => {
  const labels = {
    processing: 'Processing',
    shipped: 'Shipped',
    delivered: 'Delivered',
    cancelled: 'Cancelled'
  }
  return labels[status] || status
}

export default function Profile() {
  const { isLoggedIn, user } = useAuth()
  const [activeTab, setActiveTab] = useState('settings')
  const [searchParams] = useSearchParams()
  const [orders, setOrders] = useState(() => getOrders())

  useEffect(() => {
    const unsubscribe = subscribeToOrders(setOrders)
    return () => unsubscribe()
  }, [])

  // Check for new order param
  useEffect(() => {
    const newOrder = searchParams.get('order')
    if (newOrder) {
      setActiveTab('orders')
    }
  }, [searchParams])

  // Redirect to login if not authenticated
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />
  }

  // Redirect to login if not authenticated
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />
  }

  const tabs = [
    { id: 'settings', label: 'Settings', icon: '⚙️' },
    { id: 'privacy', label: 'Privacy Policy', icon: '🔒' },
    { id: 'faq', label: 'FAQ', icon: '❓' },
    { id: 'orders', label: 'My Orders', icon: '📦' }
  ]

  return (
    <div className="profile-page py-4">
      <div className="container-fluid">
        <div className="row">
          {/* Sidebar */}
          <div className="col-lg-3 mb-4">
            <div className="card border-0 shadow-sm rounded-4 p-4">
              <div className="text-center mb-4">
                <div className="avatar-container mb-3">
                  <img 
                    src={user?.avatar || '/images/user.png'} 
                    alt="Profile" 
                    className="rounded-circle img-fluid"
                    style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                  />
                </div>
                <h5 className="mb-1">{user?.name}</h5>
                <p className="text-muted small mb-0">{user?.email}</p>
              </div>
              
              <nav className="profile-nav">
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    className={`nav-item w-100 text-start px-3 py-2 rounded-3 border-0 mb-1 ${
                      activeTab === tab.id ? 'bg-primary text-white' : 'bg-light'
                    }`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    <span className="me-2">{tab.icon}</span>
                    {tab.label}
                  </button>
                ))}
              </nav>

              <hr />
              
              <Link to="/logout" className="btn btn-outline-danger w-100 rounded-3">
                <span className="me-2">🚪</span>
                Logout
              </Link>
            </div>
          </div>

          {/* Content */}
          <div className="col-lg-9">
            <div className="card border-0 shadow-sm rounded-4 p-4">
              {/* Settings Tab */}
              {activeTab === 'settings' && (
                <div className="settings-content">
                  <h4 className="mb-4">Account Settings</h4>
                  
                  <div className="mb-4">
                    <h6 className="text-muted mb-3">Personal Information</h6>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label">Full Name</label>
                        <input type="text" className="form-control" defaultValue={user?.name} />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">Email Address</label>
                        <input type="email" className="form-control" defaultValue={user?.email} />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">Phone Number</label>
                        <input type="tel" className="form-control" defaultValue="+234 800 123 4567" />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">Date of Birth</label>
                        <input type="date" className="form-control" defaultValue="1990-01-15" />
                      </div>
                    </div>
                  </div>

                  <hr />

                  <div className="mb-4">
                    <h6 className="text-muted mb-3">Address Book</h6>
                    <div className="card bg-light border-0 rounded-3 p-3 mb-3">
                      <div className="d-flex justify-content-between align-items-start">
                        <div>
                          <strong>Home</strong>
                          <p className="mb-0 text-muted small">
                            123 Main Street, Lagos, Nigeria
                          </p>
                        </div>
                        <span className="badge bg-primary">Default</span>
                      </div>
                    </div>
                    <button className="btn btn-outline-primary btn-sm rounded-3">
                      + Add New Address
                    </button>
                  </div>

                  <hr />

                  <div className="mb-4">
                    <h6 className="text-muted mb-3">Notifications</h6>
                    <div className="form-check form-switch mb-2">
                      <input className="form-check-input" type="checkbox" id="emailNotif" defaultChecked />
                      <label className="form-check-label" htmlFor="emailNotif">
                        Email notifications for orders
                      </label>
                    </div>
                    <div className="form-check form-switch mb-2">
                      <input className="form-check-input" type="checkbox" id="smsNotif" defaultChecked />
                      <label className="form-check-label" htmlFor="smsNotif">
                        SMS notifications for promotions
                      </label>
                    </div>
                    <div className="form-check form-switch">
                      <input className="form-check-input" type="checkbox" id="pushNotif" />
                      <label className="form-check-label" htmlFor="pushNotif">
                        Push notifications
                      </label>
                    </div>
                  </div>

                  <hr />

                  <div className="d-flex gap-2">
                    <button className="btn btn-primary rounded-3">Save Changes</button>
                    <button className="btn btn-outline-secondary rounded-3">Cancel</button>
                  </div>
                </div>
              )}

              {/* Privacy Policy Tab */}
              {activeTab === 'privacy' && (
                <div className="privacy-content">
                  <h4 className="mb-4">Privacy Policy</h4>
                  
                  <div className="policy-section mb-4">
                    <h6 className="fw-bold mb-2">1. Information We Collect</h6>
                    <p className="text-muted">
                      We collect personal information that you provide directly to us, including but not limited to:
                      name, email address, phone number, shipping address, and payment information when you create 
                      an account or place an order.
                    </p>
                  </div>

                  <div className="policy-section mb-4">
                    <h6 className="fw-bold mb-2">2. How We Use Your Information</h6>
                    <p className="text-muted">
                      We use the information we collect to: process your orders and payments, communicate with you 
                      about your orders, provide customer support, send you promotional offers (with your consent), 
                      and improve our services.
                    </p>
                  </div>

                  <div className="policy-section mb-4">
                    <h6 className="fw-bold mb-2">3. Information Sharing</h6>
                    <p className="text-muted">
                      We do not sell, trade, or otherwise transfer your personal information to outside parties. 
                      We may share information with trusted service providers who assist us in operating our website 
                      and conducting our business, as long as those parties agree to keep this information confidential.
                    </p>
                  </div>

                  <div className="policy-section mb-4">
                    <h6 className="fw-bold mb-2">4. Data Security</h6>
                    <p className="text-muted">
                      We implement appropriate security measures to protect your personal information. We use 
                      industry-standard encryption for sensitive data transmission and storage.
                    </p>
                  </div>

                  <div className="policy-section mb-4">
                    <h6 className="fw-bold mb-2">5. Your Rights</h6>
                    <p className="text-muted">
                      You have the right to access, correct, or delete your personal information at any time. 
                      You can also opt-out of marketing communications by updating your preferences in your account settings.
                    </p>
                  </div>

                  <div className="policy-section">
                    <h6 className="fw-bold mb-2">6. Contact Us</h6>
                    <p className="text-muted">
                      If you have any questions about this Privacy Policy, please contact us at 
                      <a href="mailto:privacy@groceryhub.com" className="text-primary"> privacy@groceryhub.com</a>
                    </p>
                  </div>

                  <hr />
                  <p className="text-muted small">Last updated: April 16, 2026</p>
                </div>
              )}

              {/* FAQ Tab */}
              {activeTab === 'faq' && (
                <div className="faq-content">
                  <h4 className="mb-4">Frequently Asked Questions</h4>
                  
                  <div className="accordion" id="faqAccordion">
                    <div className="accordion-item border-0 mb-3 rounded-3 shadow-sm">
                      <h2 className="accordion-header">
                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq1">
                          How do I track my order?
                        </button>
                      </h2>
                      <div id="faq1" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                        <div className="accordion-body text-muted">
                          You can track your order by logging into your account and visiting the "My Orders" section. 
                          You'll find real-time tracking information and estimated delivery times for each order.
                        </div>
                      </div>
                    </div>

                    <div className="accordion-item border-0 mb-3 rounded-3 shadow-sm">
                      <h2 className="accordion-header">
                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq2">
                          What is your return policy?
                        </button>
                      </h2>
                      <div id="faq2" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                        <div className="accordion-body text-muted">
                          We offer a 7-day return policy for most items. Perishable items cannot be returned. 
                          To initiate a return, go to your order details and select "Return Item". Our team will 
                          process your request within 24-48 hours.
                        </div>
                      </div>
                    </div>

                    <div className="accordion-item border-0 mb-3 rounded-3 shadow-sm">
                      <h2 className="accordion-header">
                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq3">
                          How can I change my delivery address?
                        </button>
                      </h2>
                      <div id="faq3" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                        <div className="accordion-body text-muted">
                          You can change your delivery address before your order is shipped by going to 
                          "Address Book" in your settings and selecting a different address. Once the order 
                          is placed, address changes may not be possible.
                        </div>
                      </div>
                    </div>

                    <div className="accordion-item border-0 mb-3 rounded-3 shadow-sm">
                      <h2 className="accordion-header">
                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq4">
                          Do you offer same-day delivery?
                        </button>
                      </h2>
                      <div id="faq4" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                        <div className="accordion-body text-muted">
                          Yes! We offer same-day delivery for orders placed before 12 PM in Lagos and surrounding areas. 
                          Delivery fees may apply based on your location.
                        </div>
                      </div>
                    </div>

                    <div className="accordion-item border-0 mb-3 rounded-3 shadow-sm">
                      <h2 className="accordion-header">
                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq5">
                          How do I become a seller on GroceryHub?
                        </button>
                      </h2>
                      <div id="faq5" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                        <div className="accordion-body text-muted">
                          To become a seller, click on "Sell on GroceryHub" at the bottom of the page or contact 
                          our partner team at sellers@groceryhub.com. We'll guide you through the registration process.
                        </div>
                      </div>
                    </div>

                    <div className="accordion-item border-0 mb-3 rounded-3 shadow-sm">
                      <h2 className="accordion-header">
                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq6">
                          Is my payment information secure?
                        </button>
                      </h2>
                      <div id="faq6" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                        <div className="accordion-body text-muted">
                          Absolutely! We use industry-standard SSL encryption and are PCI-DSS compliant. 
                          Your payment information is never stored on our servers - all transactions are 
                          processed through secure payment gateways.
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 p-4 bg-light rounded-3">
                    <h6 className="mb-2">Still have questions?</h6>
                    <p className="text-muted mb-3">Our support team is here to help!</p>
                    <div className="d-flex gap-2">
                      <a href="mailto:support@groceryhub.com" className="btn btn-primary btn-sm rounded-3">
                        Email Support
                      </a>
                      <a href="tel:+2348001234567" className="btn btn-outline-secondary btn-sm rounded-3">
                        Call Us
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {/* Orders Tab */}
              {activeTab === 'orders' && (
                <div className="orders-content">
                  <h4 className="mb-4">My Orders</h4>
                  
                  {orders.length === 0 ? (
                    <div className="text-center py-5">
                      <svg width="64" height="64" className="text-muted mb-3">
                        <use href="#package"></use>
                      </svg>
                      <h5>No orders yet</h5>
                      <p className="text-muted">Start shopping to see your orders here!</p>
                      <Link to="/" className="btn btn-primary rounded-3">Start Shopping</Link>
                    </div>
                  ) : (
                    orders.map((order) => (
                      <div key={order.orderId} className="order-card card bg-light border-0 rounded-3 p-3 mb-3">
                        <div className="d-flex justify-content-between align-items-start mb-2">
                          <div>
                            <h6 className="mb-1">Order #{order.orderId}</h6>
                            <p className="text-muted small mb-0">
                              Placed on {new Date(order.createdAt).toLocaleDateString('en-US', { 
                                year: 'numeric', 
                                month: 'long', 
                                day: 'numeric' 
                              })}
                            </p>
                          </div>
                          <span className={`badge ${getStatusColor(order.status)}`}>
                            {getStatusLabel(order.status)}
                          </span>
                        </div>
                        <hr />
                        <div className="d-flex justify-content-between align-items-center">
                          <div>
                            <span className="text-muted">{order.items.length} item(s)</span>
                            <span className="mx-2">•</span>
                            <span className="fw-bold">₦{order.total.toLocaleString()}</span>
                          </div>
                          <div>
                            {order.shipping === 0 && (
                              <span className="badge bg-success-subtle text-success me-2">Free Shipping</span>
                            )}
                            <Link to={`/track-order?order=${order.orderId}`} className="btn btn-sm btn-outline-primary rounded-3">
                              Track Order
                            </Link>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}