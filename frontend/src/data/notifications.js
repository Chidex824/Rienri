// Shared notifications state
let notifications = []
const notificationListeners = new Set()

// Initialize with some sample notifications
const sampleNotifications = [
  {
    id: 1,
    type: 'order',
    title: 'Order Placed',
    message: 'Your order #4521 has been confirmed and is being processed.',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    read: false,
    orderId: '4521'
  },
  {
    id: 2,
    type: 'delivery',
    title: 'Order Delivered',
    message: 'Your order #4498 has been delivered successfully.',
    timestamp: new Date(Date.now() - 86400000).toISOString(),
    read: true,
    orderId: '4498'
  }
]

// Initialize notifications
notifications = [...sampleNotifications]

export const getNotifications = () => [...notifications]

export const getUnreadCount = () => notifications.filter(n => !n.read).length

export const addNotification = (notification) => {
  const newNotification = {
    id: Date.now(),
    timestamp: new Date().toISOString(),
    read: false,
    ...notification
  }
  notifications = [newNotification, ...notifications]
  notifyListeners()
  return newNotification
}

export const markAsRead = (id) => {
  notifications = notifications.map(n => 
    n.id === id ? { ...n, read: true } : n
  )
  notifyListeners()
}

export const markAllAsRead = () => {
  notifications = notifications.map(n => ({ ...n, read: true }))
  notifyListeners()
}

export const clearNotification = (id) => {
  notifications = notifications.filter(n => n.id !== id)
  notifyListeners()
}

export const subscribeToNotifications = (listener) => {
  notificationListeners.add(listener)
  return () => notificationListeners.delete(listener)
}

const notifyListeners = () => {
  notificationListeners.forEach(fn => fn([...notifications]))
}

// Add order notification helper
export const addOrderNotification = (orderId, items, total) => {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)
  return addNotification({
    type: 'order',
    title: 'Order Placed Successfully! 🎉',
    message: `Order #${orderId} with ${itemCount} item(s) totaling ₦${total.toLocaleString()} has been confirmed.`,
    orderId
  })
}

export default {
  getNotifications,
  getUnreadCount,
  addNotification,
  markAsRead,
  markAllAsRead,
  clearNotification,
  subscribeToNotifications,
  addOrderNotification
}