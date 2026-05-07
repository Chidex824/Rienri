// Shared orders state for tracking
let orders = []
const orderListeners = new Set()

export const getOrders = () => [...orders]

export const getOrderById = (orderId) => orders.find(o => o.orderId === orderId)

export const addOrder = (order) => {
  const newOrder = {
    ...order,
    status: 'processing',
    createdAt: new Date().toISOString()
  }
  orders = [newOrder, ...orders]
  notifyListeners()
  return newOrder
}

export const updateOrderStatus = (orderId, status) => {
  orders = orders.map(o => 
    o.orderId === orderId ? { ...o, status } : o
  )
  notifyListeners()
}

export const subscribeToOrders = (listener) => {
  orderListeners.add(listener)
  return () => orderListeners.delete(listener)
}

const notifyListeners = () => {
  orderListeners.forEach(fn => fn([...orders]))
}

export default {
  getOrders,
  getOrderById,
  addOrder,
  updateOrderStatus,
  subscribeToOrders
}