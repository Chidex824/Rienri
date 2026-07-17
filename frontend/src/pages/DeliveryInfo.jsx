import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import './DeliveryInfo.css';

const deliveryZones = [
  { zone: 'Lagos Island', time: 'Same Day', fee: 'Free', minOrder: 5000 },
  { zone: 'Lagos Mainland', time: 'Next Day', fee: '₦500', minOrder: 3000 },
  { zone: 'Ogun State', time: '1-2 Days', fee: '₦1,000', minOrder: 5000 },
  { zone: 'Oyo State', time: '2-3 Days', fee: '₦1,500', minOrder: 7000 },
  { zone: 'Other States', time: '3-5 Days', fee: '₦2,000', minOrder: 10000 }
]

const deliveryPartners = [
  { name: 'GroceryHub Express', logo: '🚚', rating: 4.8 },
  { name: 'FastLogistics', logo: '📦', rating: 4.5 },
  { name: 'QuickDeliver', logo: '⚡', rating: 4.7 },
  { name: 'DHL', logo: '⚡', rating: 4.7 },
  { name: 'Speedaf', logo: '⚡', rating: 4.7 },
  { name: 'FedEx', logo: '⚡', rating: 4.7 }
]

export default function DeliveryInfo() {
  const [selectedZone, setSelectedZone] = useState(deliveryZones[0])

  return (
    <div className="delivery-info-page py-5">
      <div className="container-fluid">
        <h2 className="mb-4">Delivery Information</h2>

        {/* Delivery Zones */}
        <div className="card border-0 shadow-sm rounded-4 p-4 mb-4">
          <h4 className="mb-4">Delivery Zones & Times</h4>
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Zone</th>
                  <th>Delivery Time</th>
                  <th>Delivery Fee</th>
                  <th>Minimum Order</th>
                </tr>
              </thead>
              <tbody>
                {deliveryZones.map((zone, index) => (
                  <tr 
                    key={index} 
                    onClick={() => setSelectedZone(zone)}
                    style={{ cursor: 'pointer' }}
                    className={selectedZone.zone === zone.zone ? 'table-primary' : ''}
                  >
                    <td>{zone.zone}</td>
                    <td>{zone.time}</td>
                    <td>{zone.fee}</td>
                    <td>₦{zone.minOrder.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Free Delivery Info */}
        <div className="card border-0 shadow-sm rounded-4 p-4 mb-4">
          <h4 className="mb-3">🎉 Free Delivery</h4>
          <p className="text-muted mb-0">
            Enjoy <strong>free delivery</strong> on orders above <strong>₦5,000</strong> within Lagos!
            No code needed - free shipping is automatically applied at checkout.
          </p>
        </div>

        {/* Delivery Partners */}
        <div className="card border-0 shadow-sm rounded-4 p-4 mb-4">
          <h4 className="mb-4">Our Delivery Partners</h4>
          <div className="row">
            {deliveryPartners.map((partner, index) => (
              <div className="col-md-4 mb-3" key={index}>
                <div className="card bg-light border-0 rounded-3 p-3 text-center">
                  <span className="fs-1">{partner.logo}</span>
                  <h6 className="mb-2">{partner.name}</h6>
                  <div className="rating">
                    {[1, 2, 3, 4, 5].map(star => (
                      <svg 
                        key={star} 
                        width="16" 
                        height="16" 
                        className={star <= partner.rating ? 'text-warning' : 'text-muted'}
                      >
                        <use href={star <= partner.rating ? '#star-solid' : '#star'}></use>
                      </svg>
                    ))}
                    <span className="ms-1 text-muted">({partner.rating})</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* How It Works */}
        <div className="card border-0 shadow-sm rounded-4 p-4 mb-4">
          <h4 className="mb-4">How Delivery Works</h4>
          <div className="row">
            <div className="col-md-3 text-center mb-3">
              <div className="step-icon mb-3">🛒</div>
              <h6>1. Place Order</h6>
              <p className="text-muted small">Add items to cart and checkout</p>
            </div>
            <div className="col-md-3 text-center mb-3">
              <div className="step-icon mb-3">📱</div>
              <h6>2. Order Confirmed</h6>
              <p className="text-muted small">Receive confirmation via SMS/Email</p>
            </div>
            <div className="col-md-3 text-center mb-3">
              <div className="step-icon mb-3">🚚</div>
              <h6>3. Out for Delivery</h6>
              <p className="text-muted small">Track your order in real-time</p>
            </div>
            <div className="col-md-3 text-center mb-3">
              <div className="step-icon mb-3">📦</div>
              <h6>4. Delivered</h6>
              <p className="text-muted small">Receive your fresh groceries</p>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="card border-0 shadow-sm rounded-4 p-4">
          <h4 className="mb-4">Delivery FAQs</h4>
          <div className="accordion" id="deliveryFaq">
            <div className="accordion-item border-0 mb-3 rounded-3 shadow-sm">
              <h2 className="accordion-header">
                <button className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#dfaq1">
                  Can I change my delivery address after ordering?
                </button>
              </h2>
              <div id="dfaq1" className="accordion-collapse collapse" data-bs-parent="#deliveryFaq">
                <div className="accordion-body">
                  Yes, you can change your delivery address before your order is shipped. 
                  Go to your order details or contact customer support. Note that changing 
                  the address may affect delivery time.
                </div>
              </div>
            </div>
            <div className="accordion-item border-0 mb-3 rounded-3 shadow-sm">
              <h2 className="accordion-header">
                <button className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#dfaq2">
                  What if I'm not home during delivery?
                </button>
              </h2>
              <div id="dfaq2" className="accordion-collapse collapse" data-bs-parent="#deliveryFaq">
                <div className="accordion-body">
                  Our delivery partner will contact you before arrival. If you're not available, 
                  they can leave the package at your doorstep or a safe location. You can also 
                  reschedule delivery.
                </div>
              </div>
            </div>
            <div className="accordion-item border-0 mb-3 rounded-3 shadow-sm">
              <h2 className="accordion-header">
                <button className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#dfaq3">
                  Do you deliver on weekends?
                </button>
              </h2>
              <div id="dfaq3" className="accordion-collapse collapse" data-bs-parent="#deliveryFaq">
                <div className="accordion-body">
                  Yes! We deliver 7 days a week, including weekends. Same-day delivery is 
                  available for orders placed before 12 PM on weekdays.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}