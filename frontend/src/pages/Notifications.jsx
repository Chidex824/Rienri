import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  getNotifications, 
  subscribeToNotifications, 
  markAsRead, 
  markAllAsRead,
  clearNotification 
} from '../data/notifications';
import './Notifications.css';
import api from '../api/axios';

const getTimeAgo = (timestamp) => {
  const now = new Date()
  const time = new Date(timestamp)
  const diff = now - time
  
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)
  
  if (minutes < 1) return 'Just now'
  if (minutes < 60) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`
  if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`
  if (days < 7) return `${days} day${days > 1 ? 's' : ''} ago`
  return time.toLocaleDateString()
}

const getNotificationIcon = (type) => {
  const icons = {
    order: '📦',
    delivery: '✅',
    payment: '💳',
    deal: '🔥',
    message: '💬',
    review: '⭐'
  }
  return icons[type] || '🔔'
}

export default function Notifications() {
  const navigate = useNavigate()
  const [notifications, setNotifications] = useState(() => getNotifications())
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    const unsubscribe = subscribeToNotifications(setNotifications)
    return () => unsubscribe()
  }, [])

  const handleNotificationClick = (notification) => {
    // Mark as read
    markAsRead(notification.id)
    
    // Navigate based on notification type
    if (notification.orderId) {
      navigate(`/track-order?order=${notification.orderId}`)
    }
  }

  const handleMarkAllAsRead = () => {
    markAllAsRead()
  }

  const handleDelete = (e, id) => {
    e.stopPropagation()
    clearNotification(id)
  }

  const filteredNotifications = filter === 'all' 
    ? notifications 
    : filter === 'unread' 
      ? notifications.filter(n => !n.read)
      : notifications.filter(n => n.read)

  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <div className="notifications-page py-4">
      <div className="container-fluid">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm rounded-4">
              <div className="card-header bg-white border-0 py-3 px-4">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h4 className="mb-1">Notifications</h4>
                    <p className="text-muted small mb-0">
                      {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}
                    </p>
                  </div>
                  {unreadCount > 0 && (
                    <button 
                      className="btn btn-sm btn-outline-primary rounded-3"
                      onClick={markAllAsRead}
                    >
                      Mark all as read
                    </button>
                  )}
                </div>
              </div>

              <div className="card-body p-0">
                <div className="notification-filters d-flex gap-2 px-4 py-3 border-bottom">
                  <button
                    className={`btn btn-sm rounded-pill ${filter === 'all' ? 'btn-primary' : 'btn-outline-secondary'}`}
                    onClick={() => setFilter('all')}
                  >
                    All
                  </button>
                  <button
                    className={`btn btn-sm rounded-pill ${filter === 'unread' ? 'btn-primary' : 'btn-outline-secondary'}`}
                    onClick={() => setFilter('unread')}
                  >
                    Unread ({unreadCount})
                  </button>
                  <button
                    className={`btn btn-sm rounded-pill ${filter === 'read' ? 'btn-primary' : 'btn-outline-secondary'}`}
                    onClick={() => setFilter('read')}
                  >
                    Read
                  </button>
                </div>

                <div className="notification-list">
                  {filteredNotifications.length === 0 ? (
                    <div className="text-center py-5">
                      <svg width="48" height="48" className="text-muted mb-3">
                        <use href="#bell"></use>
                      </svg>
                      <p className="text-muted">No notifications</p>
                    </div>
                  ) : (
                    filteredNotifications.map((notification) => (
                      <div 
                        key={notification.id} 
                        className={`notification-item d-flex align-items-start p-4 border-bottom ${!notification.read ? 'bg-light' : ''}`}
                        onClick={() => handleNotificationClick(notification)}
                        style={{ cursor: 'pointer' }}
                      >
                        <div className="notification-icon me-3">
                          <span className="fs-4">{getNotificationIcon(notification.type)}</span>
                        </div>
                        <div className="notification-content flex-grow-1">
                          <div className="d-flex justify-content-between align-items-start">
                            <div>
                              <h6 className="mb-1 fw-semibold">{notification.title}</h6>
                              <p className="mb-2 text-muted small">{notification.message}</p>
                              <span className="text-muted small">{getTimeAgo(notification.timestamp)}</span>
                            </div>
                            {!notification.read && (
                              <span className="badge bg-primary rounded-pill">New</span>
                            )}
                          </div>
                        </div>
                        <button 
                          className="btn btn-sm btn-outline-secondary ms-2"
                          onClick={(e) => handleDelete(e, notification.id)}
                        >
                          <svg width="16" height="16">
                            <use href="#trash"></use>
                          </svg>
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}