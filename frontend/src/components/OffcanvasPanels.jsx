import './OffcanvasPanels.css'

export default function OffcanvasPanels() {
  return (
    <>
      {/* Cart Offcanvas */}
      <div className="offcanvas offcanvas-end" data-bs-scroll="true" tabIndex="-1" id="offcanvasCart" aria-labelledby="My Cart">
        <div className="offcanvas-header justify-content-center">
          <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
        <div className="offcanvas-body">
          <div className="order-md-last">
            <h4 className="d-flex justify-content-between align-items-center mb-3">
              <span className="text-primary">Your cart</span>
              <span className="badge bg-primary rounded-pill">3</span>
            </h4>
            <ul className="list-group mb-3">
              <li className="list-group-item d-flex justify-content-between lh-sm">
                <div>
                  <h6 className="my-0">Growers cider</h6>
                  <small className="text-body-secondary">Brief description</small>
                </div>
                <span className="text-body-secondary">₦12</span>
              </li>
              <li className="list-group-item d-flex justify-content-between lh-sm">
                <div>
                  <h6 className="my-0">Fresh grapes</h6>
                  <small className="text-body-secondary">Brief description</small>
                </div>
                <span className="text-body-secondary">₦8</span>
              </li>
              <li className="list-group-item d-flex justify-content-between lh-sm">
                <div>
                  <h6 className="my-0">Heinz tomato ketchup</h6>
                  <small className="text-body-secondary">Brief description</small>
                </div>
                <span className="text-body-secondary">₦5</span>
              </li>
              <li className="list-group-item d-flex justify-content-between">
                <span>Total (NGN)</span>
                <strong>₦20</strong>
              </li>
            </ul>
            <button className="w-100 btn btn-primary btn-lg" type="submit">Continue to checkout</button>
          </div>
        </div>
      </div>

      {/* Notifications Offcanvas */}
      <div className="offcanvas offcanvas-end" tabIndex="-1" id="offcanvasNotifications" aria-labelledby="offcanvasNotificationsLabel">
        <div className="offcanvas-header justify-content-between">
          <h5 id="offcanvasNotificationsLabel" className="mb-0">Notifications</h5>
          <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
        <div className="offcanvas-body">
          <div className="notification-list list-group">
            <div className="list-group-item border-0 rounded-3 mb-2">
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <p className="mb-1 fw-bold">Order shipped</p>
                  <small className="text-muted">Your order #4523 is on the way.</small>
                </div>
                <small className="text-muted">2m</small>
              </div>
            </div>
            <div className="list-group-item border-0 rounded-3 mb-2">
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <p className="mb-1 fw-bold">New message</p>
                  <small className="text-muted">A seller replied to your question.</small>
                </div>
                <small className="text-muted">14m</small>
              </div>
            </div>
            <div className="list-group-item border-0 rounded-3">
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <p className="mb-1 fw-bold">Daily deals</p>
                  <small className="text-muted">Check today's fresh offers.</small>
                </div>
                <small className="text-muted">1h</small>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Search Offcanvas */}
      <div className="offcanvas offcanvas-end" data-bs-scroll="true" tabIndex="-1" id="offcanvasSearch" aria-labelledby="Search">
        <div className="offcanvas-header justify-content-center">
          <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
        <div className="offcanvas-body">
          <div className="order-md-last">
            <h4 className="d-flex justify-content-between align-items-center mb-3">
              <span className="text-primary">Search</span>
            </h4>
            <form role="search" action="/" method="get" className="d-flex mt-3 gap-0">
              <input 
                className="form-control rounded-start rounded-0 bg-light" 
                type="text" 
                placeholder="What are you looking for?" 
                aria-label="What are you looking for?"
              />
              <button className="btn btn-dark rounded-end rounded-0" type="submit" onClick={() => handleTabClick(Search)}>Search</button>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}