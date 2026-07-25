import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Seller.css'

const ALLOWED_CATEGORIES = [
  'Wines',
  'Bread',
  'Cookies',
  'Candies',
  'Juices',
  'Fruits',
  'Vegetables'
]

export default function Seller() {
  const [sellerType, setSellerType] = useState('individual')
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    productName: '',
    category: '',
    price: '',
    description: '',
    image: '',
    companyName: '',
    companyRegNumber: '',
    country: '',
    companyType: ''
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((s) => ({ ...s, [name]: value }))
  }

  const validate = () => {
    setError('')
    if (!form.name || !form.email || !form.phone) {
      setError('Please provide your name, email and phone.')
      return false
    }
    if (!form.productName || !form.category) {
      setError('Please provide a product name and select a category.')
      return false
    }
    // Enforce allowed categories
    if (!ALLOWED_CATEGORIES.includes(form.category)) {
      setError(`Category not accepted. Allowed: ${ALLOWED_CATEGORIES.join(', ')}`)
      return false
    }
    if (sellerType === 'company') {
      if (!form.companyName || !form.companyRegNumber || !form.country || !form.companyType) {
        setError('Please fill all company registration fields.')
        return false
      }
    }
    return true
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSuccess('')
    if (!validate()) return

    // Save listing to localStorage for now
    const listings = JSON.parse(localStorage.getItem('sellerListings') || '[]')
    listings.push({
      id: Date.now(),
      sellerType,
      ...form,
      createdAt: new Date().toISOString()
    })
    localStorage.setItem('sellerListings', JSON.stringify(listings))
    setSuccess('Listing submitted. Our team will review and publish it shortly.')
    setForm({
      name: '',
      email: '',
      phone: '',
      productName: '',
      category: '',
      price: '',
      description: '',
      image: '',
      companyName: '',
      companyRegNumber: '',
      country: '',
      companyType: ''
    })
    setTimeout(() => setSuccess(''), 4000)
  }

  return (
    <div className="seller-page py-5">
      <div className="container-fluid">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm rounded-4 p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h3>Become a Seller</h3>
                <Link to="/" className="btn btn-link">Back to Home</Link>
              </div>

              <p className="text-muted">Sell your products on GroceryHub. We currently accept the following product types: {ALLOWED_CATEGORIES.join(', ')}.</p>

              {error && <div className="alert alert-danger">{error}</div>}
              {success && <div className="alert alert-success">{success}</div>}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Seller Type</label>
                  <div>
                    <div className="form-check form-check-inline">
                      <input className="form-check-input" type="radio" name="sellerType" id="indiv" value="individual" checked={sellerType==='individual'} onChange={() => setSellerType('individual')} />
                      <label className="form-check-label" htmlFor="indiv">Individual</label>
                    </div>
                    <div className="form-check form-check-inline">
                      <input className="form-check-input" type="radio" name="sellerType" id="company" value="company" checked={sellerType==='company'} onChange={() => setSellerType('company')} />
                      <label className="form-check-label" htmlFor="company">Company / Business</label>
                    </div>
                  </div>
                </div>

                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label">Your Name</label>
                    <input name="name" value={form.name} onChange={handleChange} className="form-control" required />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Email</label>
                    <input name="email" type="email" value={form.email} onChange={handleChange} className="form-control" required />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Phone</label>
                    <input name="phone" value={form.phone} onChange={handleChange} className="form-control" required />
                  </div>

                  {sellerType === 'company' && (
                    <>
                      <div className="col-md-6">
                        <label className="form-label">Company Name</label>
                        <input name="companyName" value={form.companyName} onChange={handleChange} className="form-control" />
                      </div>
                      <div className="col-md-4">
                        <label className="form-label">Registration Number</label>
                        <input name="companyRegNumber" value={form.companyRegNumber} onChange={handleChange} className="form-control" />
                      </div>
                      <div className="col-md-4">
                        <label className="form-label">Country</label>
                        <input name="country" value={form.country} onChange={handleChange} className="form-control" />
                      </div>
                      <div className="col-md-4">
                        <label className="form-label">Company Type</label>
                        <select name="companyType" value={form.companyType} onChange={handleChange} className="form-select">
                          <option value="">Select type</option>
                          <option value="private">Private</option>
                          <option value="public">Public</option>
                        </select>
                      </div>
                    </>
                  )}

                  <div className="col-md-6">
                    <label className="form-label">Product Name</label>
                    <input name="productName" value={form.productName} onChange={handleChange} className="form-control" required />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Category</label>
                    <select name="category" value={form.category} onChange={handleChange} className="form-select" required>
                      <option value="">Select a category</option>
                      {ALLOWED_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>

                  <div className="col-md-4">
                    <label className="form-label">Price</label>
                    <input name="price" value={form.price} onChange={handleChange} className="form-control" />
                  </div>
                  <div className="col-md-8">
                    <label className="form-label">Image URL</label>
                    <input name="image" value={form.image} onChange={handleChange} className="form-control" />
                  </div>

                  <div className="col-12">
                    <label className="form-label">Description</label>
                    <textarea name="description" value={form.description} onChange={handleChange} className="form-control" rows="4"></textarea>
                  </div>
                </div>

                <div className="mt-4 d-flex gap-2">
                  <button className="btn btn-primary" type="submit">Submit Listing</button>
                  <Link to="/" className="btn btn-outline-secondary">Cancel</Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
