import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import './BrandCarousel.css'

const brands = [
  { id: 1, brand: 'Amber Jar', title: 'Honey best nectar you wish to get', image: '/images/product-thumb-11.jpg' },
  { id: 2, brand: 'Amber Jar', title: 'Honey best nectar you wish to get', image: '/images/product-thumb-12.jpg' },
  { id: 3, brand: 'Amber Jar', title: 'Honey best nectar you wish to get', image: '/images/product-thumb-13.jpg' },
  { id: 4, brand: 'Amber Jar', title: 'Honey best nectar you wish to get', image: '/images/product-thumb-14.jpg' },
  { id: 5, brand: 'Amber Jar', title: 'Honey best nectar you wish to get', image: '/images/product-thumb-11.jpg' },
  { id: 6, brand: 'Amber Jar', title: 'Honey best nectar you wish to get', image: '/images/product-thumb-12.jpg' },
]

export default function BrandCarousel() {
  const swiperRef = useRef(null)

  useEffect(() => {
    if (window.Swiper && swiperRef.current) {
      const swiper = new window.Swiper(swiperRef.current, {
        slidesPerView: 3,
        spaceBetween: 20,
        loop: true,
        navigation: {
          nextEl: '#brand-carousel-next',
          prevEl: '#brand-carousel-prev'
        },
        autoplay: {
          delay: 4000,
          disableOnInteraction: false
        },
        breakpoints: {
          320: { slidesPerView: 1 },
          480: { slidesPerView: 2 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1200: { slidesPerView: 3 }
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
              <h2 className="section-title">Newly Arrived Brands</h2>
              <div className="d-flex align-items-center">
                <Link to="/category" className="btn-link text-decoration-none">View All Categories →</Link>
                <div className="swiper-buttons">
                  <button id="brand-carousel-prev" className="swiper-prev btn btn-yellow">❮</button>
                  <button id="brand-carousel-next" className="swiper-next btn btn-yellow">❯</button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-md-12">
            <div className="brand-carousel swiper" ref={swiperRef}>
              <div className="swiper-wrapper">
                {brands.map((brand) => (
                  <div className="swiper-slide" key={brand.id}>
                    <div className="card mb-3 p-3 rounded-4 shadow border-0">
                      <div className="row g-0">
                        <div className="col-md-4">
                          <img src={brand.image} className="img-fluid rounded" alt={brand.title} />
                        </div>
                        <div className="col-md-8">
                          <div className="card-body py-0">
                            <p className="text-muted mb-0">{brand.brand}</p>
                            <h5 className="card-title">{brand.title}</h5>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}