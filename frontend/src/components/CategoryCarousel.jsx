import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import './CategoryCarousel.css'

const categories = [
  { id: 1, name: 'Fruits & Veges', image: '/images/icon-vegetables-broccoli.png', link: '/category' },
  { id: 2, name: 'Breads & Sweets', image: '/images/icon-bread-baguette.png', link: '/category' },
  { id: 3, name: 'Soft Drinks, Juices & Smoothies', image: '/images/icon-soft-drinks-bottle.png', link: '/category' },
  { id: 4, name: 'Wines', image: '/images/icon-wine-glass-bottle.png', link: '/category' },
  { id: 5, name: 'Fresh Meat, Poultry & Seafood', image: '/images/icon-animal-products-drumsticks.png', link: '/category' },
  { id: 6, name: 'Breads & Sweets', image: '/images/icon-bread-herb-flour.png', link: '/category' },
]

export default function CategoryCarousel() {
  const swiperRef = useRef(null)

  useEffect(() => {
    if (window.Swiper && swiperRef.current) {
      const swiper = new window.Swiper(swiperRef.current, {
        slidesPerView: 6,
        spaceBetween: 20,
        loop: true,
        navigation: {
          nextEl: '#category-carousel-next',
          prevEl: '#category-carousel-prev'
        },
        autoplay: {
          delay: 3000,
          disableOnInteraction: false
        },
        breakpoints: {
          320: { slidesPerView: 2 },
          480: { slidesPerView: 3 },
          768: { slidesPerView: 4 },
          1024: { slidesPerView: 5 },
          1200: { slidesPerView: 6 }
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
              <h2 className="section-title">Category</h2>
              <div className="d-flex align-items-center">
                <Link to="/category" className="btn-link text-decoration-none">View All Categories →</Link>
                <div className="swiper-buttons">
                  <button id="category-carousel-prev" className="swiper-prev btn btn-yellow">❮</button>
                  <button id="category-carousel-next" className="swiper-next btn btn-yellow">❯</button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-md-12">
            <div className="category-carousel swiper" ref={swiperRef}>
              <div className="swiper-wrapper">
                {categories.map((cat) => (
                  <Link to={cat.link} className="nav-link category-item swiper-slide" key={cat.id}>
                    <img src={cat.image} alt={cat.name} />
                    <h3 className="category-title">{cat.name}</h3>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}