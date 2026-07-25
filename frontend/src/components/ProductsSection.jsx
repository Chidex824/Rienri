import { useEffect, useState } from 'react';
import api from '../api/axios';
import ProductCard from './ProductCard';
import ProductDetail from '../pages/ProductDetail';
import './ProductsSection.css'

function ProductsSection() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [activeTab, setActiveTab] = useState('all')

  const handleTabClick = (tab) => {
    setActiveTab(tab)
  }

  useEffect(() => {
    api.get('/grocery/')
      .then((response) => {
        const mappedProducts = response.data.map((item) => ({
          id: item.id,
          name: item.name,
          image: '/',
          units: `${item.quantity} Units`,
          rating: 4.5,
          price: item.price,
          discount: null,
        }))

        setProducts(mappedProducts)
      })
      .catch((err) => {
        console.error('Failed to load products', err)
        setError('Unable to load products from the backend.')
      })
      .finally(() => setLoading(false))
  }, [])

  const renderProductGrid = () => {
    if (loading) {
      return <p>Loading products...</p>
    }

    if (error) {
      return <p className="text-danger">{error}</p>
    }

    if (products.length === 0) {
      return <p>No products available.</p>
    }

    return (
      <div className="product-grid row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 row-cols-xl-5">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    )
  }

  return (
    <section className="py-5">
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-12">
            <div className="bootstrap-tabs product-tabs">
              <div className="tabs-header d-flex justify-content-between border-bottom my-5">
                <h3>Trending Products</h3>
                <nav>
                  <div className="nav nav-tabs" id="nav-tab" role="tablist">
                    <button 
                      className={`nav-link text-uppercase fs-6 ${activeTab === 'all' ? 'active' : ''}`}
                      onClick={() => handleTabClick('all')}
                    >
                      All
                    </button>
                    <button 
                      className={`nav-link text-uppercase fs-6 ${activeTab === 'fruits' ? 'active' : 'vegetables'}`}
                      onClick={() => handleTabClick('fruits')}
                    >
                      Fruits & Veges
                    </button>
                    <button 
                      className={`nav-link text-uppercase fs-6 ${activeTab === 'juices' ? 'active' : ''}`}
                      onClick={() => handleTabClick('juices')}
                    >
                      Juices
                    </button>
                  </div>
                </nav>
              </div>
              <div className="tab-content" id="nav-tabContent">
                <div className={`tab-pane fade show ${activeTab === 'all' ? 'active' : ''}`}>
                  {renderProductGrid()}
                </div>
                <div className={`tab-pane fade show ${activeTab === 'fruits' ? 'active' : 'vegetables'}`}>
                  {renderProductGrid()}
                </div>
                <div className={`tab-pane fade show ${activeTab === 'juices' ? 'active' : ''}`}>
                  {renderProductGrid()}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProductsSection;