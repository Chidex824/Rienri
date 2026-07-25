import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';

// Components
import Icons from './components/Icons';
import Preloader from './components/Preloader';
import OffcanvasPanels from './components/OffcanvasPanels';
import Header from './components/Header';
import BannerCarousel from './components/BannerCarousel';
import CategoryCarousel from './components/CategoryCarousel';
import BrandCarousel from './components/BrandCarousel';
import ProductsSection from './components/ProductsSection';
import ProductCard from './components/ProductCard';
import Footer from './components/Footer';
import BestSellingSection from './components/BestSellingSection';

// Pages
import Login from './Auth/Login';
import Signup from './Auth/Signup';
import Cart from './Order/Cart';
import Checkout from './Order/Checkout';
import Notifications from './pages/Notifications';
import Profile from './Profile/Profile';
import ProductDetail from './pages/ProductDetail';
import Order from './Order/Order';
import TrackOrder from './Order/TrackOrder';
import DeliveryInfo from './pages/DeliveryInfo';
import Category from './pages/Category';
import Blog from './pages/Blog';
import Seller from './pages/Seller';



function App() {
  const [scriptsLoaded, setScriptsLoaded] = useState(false)

  useEffect(() => {
    // Load both Swiper and Bootstrap in parallel
    const loadScripts = async () => {
      // Load Swiper
      const swiperScript = document.createElement('script')
      swiperScript.src = 'https://cdn.jsdelivr.net/npm/swiper@9/swiper-bundle.min.js'
      swiperScript.async = false
      
      // Load Bootstrap
      const bootstrapScript = document.createElement('script')
      bootstrapScript.src = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha3/dist/js/bootstrap.bundle.min.js'
      bootstrapScript.async = false
      
      // Add both to page
      document.body.appendChild(swiperScript)
      document.body.appendChild(bootstrapScript)

      // Wait for both to load
      await Promise.all([
        new Promise(resolve => swiperScript.onload = resolve),
        new Promise(resolve => bootstrapScript.onload = resolve)
      ])

      setScriptsLoaded(true)
    }

    loadScripts()
  }, [])

  return (
    <BrowserRouter>
      <Icons />
      <Preloader />
      <OffcanvasPanels />
      <Header />
      <Routes>
        <Route path="/" element={
          <>
            {scriptsLoaded && <BannerCarousel />}
            {scriptsLoaded && <CategoryCarousel />}
            {scriptsLoaded && <BrandCarousel />}
            {scriptsLoaded && <BestSellingSection />}
            <ProductsSection />
            <ProductCard />
          </>
        } />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/order" element={<Order />} />
        <Route path="/track-order" element={<TrackOrder />} />
        <Route path="/delivery-info" element={<DeliveryInfo />} />
        <Route path="/category" element={<Category />} />
        <Route path="/sell" element={<Seller />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App
