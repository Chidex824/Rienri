import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import api from '../api/axios';
import './TrackOrder.css';

// Mock auth
const useAuth = () => ({ isLoggedIn: true })

// Mock orders data
const orders = [
  {
    id: '4523',
    date: 'April 14, 2026',
    status: 'delivered',
    estimatedDelivery: 'April 16, 2026',
    actualDelivery: 'April 15, 2026',
    items: [
      { name: 'Fresh Bananas', quantity: 2, price: 800 },
      { name: 'Fresh Mango', quantity: 1, price: 500 }
    ],
    total: 2100,
    trackingSteps: [
      { status: 'Order Placed', date: 'April 14, 2026 - 10:30 AM', completed: true },
      { status: 'Payment Confirmed', date: 'April 14, 2026 - 10:35 AM', completed: true },
      { status: 'Processing', date: 'April 14, 2026 - 02:00 PM', completed: true },
      { status: 'Shipped', date: 'April 15, 2026 - 09:00 AM', completed: true },
      { status: 'Out for Delivery', date: 'April 15, 2026 - 11:00 AM', completed: true },
      { status: 'Delivered', date: 'April 15, 2026 - 03:45 PM', completed: true }
    ],
    deliveryAddress: '123 Main Street, Lagos'
  },
  {
    id: '4528',
    date: 'April 15, 2026',
    status: 'shipped',
    estimatedDelivery: 'April 17, 2026',
    actualDelivery: null,
    items: [
      { name: 'Pineapple', quantity: 1, price: 1000 },
      { name: 'Red Apple', quantity: 2, price: 2000 }
    ],
    total: 3000,
    trackingSteps: [
      { status: 'Order Placed', date: 'April 15, 2026 - 02:00 PM', completed: true },
      { status: 'Payment Confirmed', date: 'April 15, 2026 - 02:05 PM', completed: true },
      { status: 'Processing', date: 'April 15, 2026 - 04:00 PM', completed: true },
      { status: 'Shipped', date: 'April 16, 2026 - 10:00 AM', completed: true },
      { status: 'Out for Delivery', date: null, completed: false },
      { status: 'Delivered', date: null, completed: false }
    ],
    deliveryAddress: '123 Main Street, Lagos'
  },
  {
    id: '4532',
    date: 'April 16, 2026',
    status: 'processing',
    estimatedDelivery: 'April 18, 2026',
    actualDelivery: null,
    items: [
      { name: 'Organic Carrots', quantity: 2, price: 600 },
      { name: 'Fresh Tomatoes', quantity: 3, price: 450 }
    ],
    total: 1050,
    trackingSteps: [
      { status: 'Order Placed', date: 'April 16, 2026 - 09:00 AM', completed: true },
      { status: 'Payment Confirmed', date: 'April 16, 2026 - 09:05 AM', completed: true },
      { status: 'Processing', date: null, completed: false },
      { status: 'Shipped', date: null, completed: false },
      { status: 'Out for Delivery', date: null, completed: false },
      { status: 'Delivered', date: null, completed: false }
    ],
    deliveryAddress: '123 Main Street, Lagos'
  }
]

export default function TrackOrder() {
  const { isLoggedIn } = useAuth()
  const [searchOrderId, setSearchOrderId] = useState('')
  const [selectedOrder, setSelectedOrder] = useState(orders[1]) // Show shipped order by default

  if (!isLoggedIn) return <Navigate to="/login" replace />

  const handleSearch = (e) => {
    e.preventDefault()
    const order = orders.find(o => o.id === searchOrderId)
    if (order) setSelectedOrder(order)
    else alert('Order not found')
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered': return 'success'
      case 'shipped': return 'info'
      case 'processing': return 'warning'
      default: return 'secondary'
    }
  }

  return (
    <div className="track-order-page py-5">
      <div className="container-fluid">
        <h2 className="mb-4">Track Your Order</h2>

        {/* Search by Order ID */}
        <div className="card border-0 shadow-sm rounded-4 p-4 mb-4">
          <form onSubmit={handleSearch} className="d-flex gap-2">
            <input 
              type="text" 
              className="form-control" 
              placeholder="Enter Order ID (e.g., 4523)"
              value={searchOrderId}
              onChange={(e) => setSearchOrderId(e.target.value)}
            />
            <button type="submit" className="btn btn-primary rounded-3">
              Track
            </button>
          </form>
        </div>

        {/* Order List */}
        <div className="row mb-4">
          {orders.map(order => (
            <div className="col-md-4 mb-3" key={order.id}>
              <div 
                className={`card border-0 shadow-sm rounded-4 p-3 cursor-pointer ${
                  selectedOrder?.id === order.id ? 'border-primary' : ''
                }`}
                onClick={() => setSelectedOrder(order)}
                style={{ cursor: 'pointer' }}
              >
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <h6 className="mb-0">Order #{order.id}</h6>
                  <span className={`badge bg-${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </div>
                <p className="text-muted small mb-1">Placed: {order.date}</p>
                <p className="text-muted small mb-0">Total: ₦{order.total.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>

        {selectedOrder && (
          <div className="row">
            {/* Tracking Timeline */}
            <div className="col-lg-8">
              <div className="card border-0 shadow-sm rounded-4 p-4">
                <div className="d-flex justify-content-between align-items-start mb-4">
                  <div>
                    <h5 className="mb-1">Order #{selectedOrder.id}</h5>
                    <p className="text-muted mb-0">
                      Estimated Delivery: {selectedOrder.estimatedDelivery}
                    </p>
                  </div>
                  <span className={`badge bg-${getStatusColor(selectedOrder.status)} fs-6`}>
                    {selectedOrder.status}
                  </span>
                </div>

                {/* Timeline */}
                <div className="tracking-timeline">
                  {selectedOrder.trackingSteps.map((step, index) => (
                    <div 
                      key={index} 
                      className={`timeline-item d-flex ${step.completed ? 'completed' : ''}`}
                    >
                      <div className="timeline-marker">
                        <div className={`marker ${step.completed ? 'bg-success' : 'bg-secondary'}`}>
                          {step.completed && (
                            <svg width="16" height="16">
                              <use href="#check"></use>
                            </svg>
                          )}
                        </div>
                        {index < selectedOrder.trackingSteps.length - 1 && (
                          <div className={`timeline-line ${step.completed ? 'active' : ''}`}></div>
                        )}
                      </div>
                      <div className="timeline-content">
                        <h6 className={`mb-1 ${step.completed ? 'text-dark' : 'text-muted'}`}>
                          {step.status}
                        </h6>
                        {step.date && (
                          <p className="text-muted small mb-0">{step.date}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Order Details */}
            <div className="col-lg-4">
              <div className="card border-0 shadow-sm rounded-4 p-4 mb-3">
                <h6 className="mb-3">Delivery Address</h6>
                <p className="text-muted mb-0">{selectedOrder.deliveryAddress}</p>
              </div>

              <div className="card border-0 shadow-sm rounded-4 p-4">
                <h6 className="mb-3">Order Items</h6>
                {selectedOrder.items.map((item, index) => (
                  <div key={index} className="d-flex justify-content-between mb-2">
                    <span className="text-muted">{item.name} × {item.quantity}</span>
                    <span>₦{item.price}</span>
                  </div>
                ))}
                <hr />
                <div className="d-flex justify-content-between">
                  <span className="fw-bold">Total</span>
                  <span className="fw-bold text-primary">₦{selectedOrder.total.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}