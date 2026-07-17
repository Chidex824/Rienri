import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './BannerCarousel.css';
import api from '../api/axios';

const banners = [
  {
    id: 1,
    category: '100% natural',
    title: 'Fresh Smoothie & Summer Juice',
    description: 'Enjoy the refreshing taste of our fresh smoothies and summer juices.',
    image: '/images/product-thumb-1.png',
    btnText: 'Shop Now',
    bgClass: 'bg-info',
    btnClass: 'btn-outline-dark'
  },
  {
    id: 2,
    category: '20% off',
    title: 'Fruits & Vegetables',
    description: 'Fresh produce from the farm, delivered to your doorstep.',
    image: '/images/ad-image-1.png',
    btnText: 'Shop Collection',
    bgClass: 'bg-success-subtle',
    btnClass: 'btn-dark',
    isSale: true
  },
  {
    id: 3,
    category: '15% off',
    title: 'Baked Products',
    description: 'Freshly baked goods with a perfect balance of taste and texture.',
    image: '/images/ad-image-2.png',
    btnText: 'Shop Collection',
    bgClass: 'bg-danger text-white',
    btnClass: 'btn-outline-light',
    isSale: true
  },
  {
    id: 4,
    category: 'Limited offer',
    title: 'Healthy Snacks',
    description: 'Grab your favorite snacks at unbeatable prices.',
    image: '/images/product-thumb-2.png',
    btnText: 'Shop Collection',
    bgClass: 'bg-warning bg-opacity-25',
    btnClass: 'btn-dark'
  }
]

export default function BannerCarousel() {
  const swiperRef = useRef(null)

  useEffect(() => {
    if (window.Swiper && swiperRef.current) {
      const swiper = new window.Swiper(swiperRef.current, {
        slidesPerView: 1,
        spaceBetween: 0,
        loop: true,
        pagination: {
          el: '.swiper-pagination',
          clickable: true
        },
        navigation: {
          nextEl: '#main-swiper-next',
          prevEl: '#main-swiper-prev'
        },
        autoplay: {
          delay: 5000,
          disableOnInteraction: false
        }
      })
      return () => swiper.destroy()
    }
  }, [])

  return (
    <section className="py-3" style={{ backgroundImage: "url('/images/background-pattern.jpg')", backgroundRepeat: 'no-repeat', backgroundSize: 'cover' }}>
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-12">
            <div className="banner-carousel swiper main-swiper" ref={swiperRef}>
              <div className="swiper-wrapper">
                {banners.map((banner) => (
                  <div className="swiper-slide" key={banner.id}>
                    <div className={`banner-ad small ${banner.bgClass}`}>
                      <div className="banner-content p-4 d-flex flex-column justify-content-between h-100">
                        <div>
                          <div className={`categories mb-2 ${banner.isSale ? 'sale' : ''}`}>
                            {banner.category}
                          </div>
                          <h3 className="banner-title">{banner.title}</h3>
                          <p className="mb-3">{banner.description}</p>
                        </div>
                        <div className="d-flex align-items-center gap-3">
                          <img src={banner.image} className="img-fluid banner-thumb" alt={banner.title} />
                          <Link to="/category" className={`btn ${banner.btnClass} btn-sm text-uppercase rounded-1 px-3 py-2`}>
                            {banner.btnText}
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="swiper-pagination"></div>
              <div className="swiper-buttons">
                <button id="main-swiper-prev" className="swiper-prev btn btn-yellow">❮</button>
                <button id="main-swiper-next" className="swiper-next btn btn-yellow">❯</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}