import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { subscribeToCart, getCartItems } from '../Order/Cart'

export default function Header() {
  const [searchQuery, setSearchQuery] = useState('')
  const [cartCount, setCartCount] = useState(0)

  useEffect(() => {
    // Initialize cart count from shared state
    setCartCount(getCartItems().reduce((sum, item) => sum + item.quantity, 0))
    
    // Subscribe to cart changes
    const unsubscribe = subscribeToCart((items) => {
      setCartCount(items.reduce((sum, item) => sum + item.quantity, 0))
    })
    return () => unsubscribe()
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    console.log('Searching for:', searchQuery)
    // TODO: Connect to search API
  }

  return (
    <header>
      <div className="container-fluid">
        <div className="row py-3 border-bottom d-flex justify-content-between align-items-center">
          
          <div className="col-auto">
            <div className="main-logo">
              <Link to="/">
                <img src="/images/logo.png" alt="logo" className="img-fluid" />
              </Link>
            </div>
          </div>
          
          <div className="col-auto search-form-header d-none d-lg-block">
            <form className="d-flex" onSubmit={handleSearch}>
              <input 
                type="text" 
                className="form-control form-control-sm rounded-start" 
                placeholder="Search for products..." 
                aria-label="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button className="btn btn-primary btn-sm rounded-end" type="submit" aria-label="Search">
                <svg width="16" height="16" viewBox="0 0 24 24">
                  <use href="#search"></use>
                </svg>
              </button>
            </form>
          </div>
          
          <div className="col-auto d-flex header-actions align-items-center">
            <Link 
              to="#" 
              className="search-toggle d-lg-none d-inline-flex align-items-center justify-content-center rounded-circle bg-light p-2 me-2" 
              title="Search" 
              data-bs-toggle="offcanvas" 
              data-bs-target="#offcanvasSearch" 
              aria-controls="offcanvasSearch"
            >
              <svg width="20" height="20" viewBox="0 0 24 24">
                <use href="#search"></use>
              </svg>
            </Link>
            <Link 
              to="/notifications" 
              className="notification-pill d-none d-lg-inline-flex align-items-center justify-content-center position-relative rounded-circle bg-primary text-white me-2" 
              title="Notifications"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" className="notification-icon">
                <path fill="currentColor" d="M12 24a2.5 2.5 0 0 0 2.5-2.5H9.5A2.5 2.5 0 0 0 12 24Zm7-7v-5c0-3.07-1.63-5.64-4.5-6.32V5.5A1.5 1.5 0 0 0 13.5 4h-3A1.5 1.5 0 0 0 9 5.5v.18C6.13 6.36 4.5 8.92 4.5 12v5L3 19.5v.5h18v-.5L19 17ZM17 17H7v-5c0-2.48 1.51-4.5 5-4.5s5 2.02 5 4.5v5Z"/>
              </svg>
            </Link>
            <Link to="/profile" className="rounded-circle bg-light p-2 me-2" title="User account">
              <svg width="24" height="24" viewBox="0 0 24 24">
                <use href="#user"></use>
              </svg>
            </Link>
            <Link 
              to="/cart" 
              className="rounded-circle bg-light p-2 position-relative" 
              title="Your cart"
            >
              <svg width="24" height="24" viewBox="0 0 24 24">
                <use href="#cart"></use>
              </svg>
              {cartCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
      <div className="container-fluid">
        <div className="row py-3">
          <div className="d-flex justify-content-center justify-content-sm-between align-items-center">
            <nav className="main-menu d-flex navbar navbar-expand-lg">
              <button 
                className="navbar-toggler" 
                type="button" 
                data-bs-toggle="offcanvas" 
                data-bs-target="#offcanvasNavbar"
                aria-controls="offcanvasNavbar"
              >
                <span className="navbar-toggler-icon"></span>
              </button>

              <div className="offcanvas offcanvas-end" tabIndex="-1" id="offcanvasNavbar" aria-labelledby="offcanvasNavbarLabel">
                <div className="offcanvas-header justify-content-center">
                  <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                </div>
                <div className="offcanvas-body">
                  <select className="filter-categories border-0 mb-0 me-5">
                    <option>Shop by Departments</option>
                    <option>Groceries</option>
                    <option>Drinks</option>
                    <option>Chocolates</option>
                  </select>
                </div>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  )
}