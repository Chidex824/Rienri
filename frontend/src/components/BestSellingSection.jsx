import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from './ProductCard';
import api from '../api/axios';
import './BestSellingSection.css'

// Best selling products - name and category only (mapped to ProductsSection)
const bestSellingProducts = [
  { name: 'Fresh Tomatoes', category: 'Vegetables' },
  { name: 'Heinz Ketchup', category: 'Snacks' },
  { name: 'Bananas', category: 'Fruits' },
  { name: 'Fresh Grapes', category: 'Fruits' },
  { name: 'Organic Milk', category: 'Dairy' },
]

// Map best selling products to ProductsSection product IDs
const getProductByNameAndCategory = (name, category) => {
  const productsMap = {
    'Fresh Tomatoes': { id: 10, name: 'Fresh Tomatoes', image: '/images/tomatoes.jpg', units: '2000 Units', rating: 4.3, price: 150, category: 'Vegetables' },
    'Heinz Ketchup': { id: 11, name: 'Heinz Ketchup', image: '/images/thumb-tomatoketchup.png', units: '1000 Units', rating: 4.5, price: 2000, category: 'Snacks' },
    'Bananas': { id: 1, name: 'Fresh Bananas', image: '/images/thumb-bananas.png', units: '1000 Units', rating: 4.5, price: 800, category: 'Fruits' },
    'Fresh Grapes': { id: 12, name: 'Fresh Grapes', image: '/images/thumb-grapes.png', units: '5000 Units', rating: 4.5, price: 1500, category: 'Fruits' },
    'Organic Milk': { id: 13, name: 'Organic Milk', image: '/images/thumb-milk.png', units: '2000 Units', rating: 4.5, price: 800, category: 'Dairy' },
  }
  return productsMap[name]
}

export default function BestSellingSection() {
  const swiperRef = useRef(null)

  useEffect(() => {
    if (window.Swiper && swiperRef.current) {
      const swiper = new window.Swiper(swiperRef.current, {
        slidesPerView: 4,
        spaceBetween: 20,
        loop: true,
        navigation: {
          nextEl: '#products-carousel-next',
          prevEl: '#products-carousel-prev'
        },
        autoplay: {
          delay: 4000,
          disableOnInteraction: false
        },
        breakpoints: {
          320: { slidesPerView: 1 },
          480: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
          1200: { slidesPerView: 5 }
        }
      })
      return () => swiper.destroy()
    }
  }, [])

  return (
    <section className="py-5 overflow-hidden">
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-12">
            <div className="section-header d-flex flex-wrap justify-content-between mb-5">
              <h2 className="section-title">Best selling products</h2>
              <div className="d-flex align-items-center">
                <Link to="/category" className="btn-link text-decoration-none">View All Categories →</Link>
                <div className="swiper-buttons">
                  <button id="products-carousel-prev" className="swiper-prev btn btn-primary">❮</button>
                  <button id="products-carousel-next" className="swiper-next btn btn-primary">❯</button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-md-12">
            <div className="products-carousel swiper" ref={swiperRef}>
              <div className="swiper-wrapper">
                {bestSellingProducts.map((product, index) => {
                  const fullProduct = getProductByNameAndCategory(product.name, product.category)
                  return (
                    <div className="swiper-slide" key={index}>
                      <div className="p-2">
                        <ProductCard product={fullProduct} />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}