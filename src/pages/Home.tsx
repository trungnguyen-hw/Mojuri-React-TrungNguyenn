import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';
import { NewsletterPopup } from '../components/NewsletterPopup';

export const Home: React.FC = () => {
  const { products, fetchProducts } = useShop();

  // Slider State
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    {
      image: '/media/slider/1-1.jpg',
      title: 'Discover a \nworld of jewelry',
      buttonText: 'Explore Bestseller',
      link: '/shop',
    },
    {
      image: '/media/slider/1-2.jpg',
      title: 'Discover the\n Best of the Best',
      buttonText: 'Explore Bestseller',
      link: '/shop',
    },
    {
      image: '/media/slider/1-3.jpg',
      title: 'Oh,\n Hello Newness!',
      buttonText: 'Explore Bestseller',
      link: '/shop',
    },
  ];

  // Auto play slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  // Categories list
  const categories = [
    { name: 'Bracelets', img: '/media/product/cat-1.jpg' },
    { name: 'Charms', img: '/media/product/cat-2.jpg' },
    { name: 'Earrings', img: '/media/product/cat-3.jpg' },
    { name: 'Necklaces', img: '/media/product/cat-4.jpg' },
    { name: 'Rings', img: '/media/product/cat-5.jpg' },
  ];

  // Brands list
  const brands = [
    '/media/brand/1.jpg',
    '/media/brand/2.jpg',
    '/media/brand/3.jpg',
    '/media/brand/4.jpg',
    '/media/brand/5.jpg',
  ];

  // Filter trending and new products
  const trendingProducts = products.filter(p => p.hot).length > 0
    ? products.filter(p => p.hot).slice(0, 8)
    : products.slice(0, 8);

  const newProducts = products.filter(p => p.isNew).length > 0
    ? products.filter(p => p.isNew).slice(0, 8)
    : products.slice(0, 8);

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div id="site-main" className="site-main">
      <div id="main-content" className="main-content">
        <div id="primary" className="content-area">
          <div id="content" className="site-content" role="main">
            
            {/* Slider Section */}
            <section className="section m-b-70">
              <div className="block block-sliders auto-height color-white nav-center" style={{ position: 'relative', overflow: 'hidden', height: '100svh', maxHeight: '1080px' }}>
                <div className="slick-sliders" style={{ height: '100%' }}>
                  {slides.map((slide, index) => (
                    <div
                      key={index}
                      className={`item slick-slide ${currentSlide === index ? 'slick-active' : ''}`}
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        opacity: currentSlide === index ? 1 : 0,
                        transition: 'opacity 0.8s ease-in-out',
                        zIndex: currentSlide === index ? 1 : 0,
                        display: 'block'
                      }}
                    >
                      <div className="item-content" style={{ height: '100%' }}>
                        <div className="content-image" style={{ height: '100%' }}>
                          <img
                            width="1920"
                            height="1080"
                            src={slide.image}
                            alt="Slider Background"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                        </div>
                        <div className="item-info horizontal-start vertical-middle" style={{ zIndex: 10 }}>
                          <div className="content">
                            <h2 className="title-slider" style={{ whiteSpace: 'pre-line' }}>
                              {slide.title}
                            </h2>
                            <Link
                              className="button-slider button button-white button-outline thick-border"
                              to={slide.link}
                            >
                              {slide.buttonText}
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                {/* Previous/Next Arrows */}
                <button
                  type="button"
                  className="slick-arrow slick-prev fa fa-angle-left"
                  onClick={handlePrevSlide}
                  style={{ zIndex: 10, position: 'absolute', left: '30px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#fff', fontSize: '32px', cursor: 'pointer' }}
                ></button>
                <button
                  type="button"
                  className="slick-arrow slick-next fa fa-angle-right"
                  onClick={handleNextSlide}
                  style={{ zIndex: 10, position: 'absolute', right: '30px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#fff', fontSize: '32px', cursor: 'pointer' }}
                ></button>
                {/* Dots indicator */}
                <ul className="slick-dots" style={{ zIndex: 10, display: 'block', bottom: '30px' }}>
                  {slides.map((_, index) => (
                    <li key={index} className={currentSlide === index ? 'slick-active' : ''}>
                      <button onClick={() => setCurrentSlide(index)}>{index + 1}</button>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Banners Section */}
            <section className="section section-padding m-b-70">
              <div className="section-container large">
                <div className="block block-banners layout-1 banners-effect">
                  <div className="block-widget-wrap small-space">
                    <div className="row">
                      <div className="col-md-4 section-column left sm-m-b">
                        <div className="block-widget-banner">
                          <div className="bg-banner">
                            <div className="banner-wrapper banners">
                              <div className="banner-image">
                                <Link to="/shop">
                                  <img width="630" height="457" src="/media/banner/banner-1-1.jpg" alt="New Arrivals" />
                                </Link>
                              </div>
                              <div className="banner-wrapper-infor">
                                <div className="info">
                                  <div className="content">
                                    <h3 className="title-banner">New Arrivals</h3>
                                    <Link className="button" to="/shop">Shop Now</Link>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-4 section-column center sm-m-b">
                        <div className="block-widget-banner">
                          <div className="bg-banner">
                            <div className="banner-wrapper banners">
                              <div className="banner-image">
                                <Link to="/shop">
                                  <img width="450" height="457" src="/media/banner/banner-1-2.jpg" alt="Best Seller" />
                                </Link>
                              </div>
                              <div className="banner-wrapper-infor text-center">
                                <div className="info">
                                  <div className="content">
                                    <h3 className="title-banner">Best Seller</h3>
                                    <Link className="button center" to="/shop">Shop Now</Link>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-4 section-column right">
                        <div className="block-widget-banner">
                          <div className="bg-banner">
                            <div className="banner-wrapper banners">
                              <div className="banner-image">
                                <Link to="/shop">
                                  <img width="630" height="457" src="/media/banner/banner-1-3.jpg" alt="Clearance Sale" />
                                </Link>
                              </div>
                              <div className="banner-wrapper-infor">
                                <div className="info">
                                  <div className="content">
                                    <h3 className="title-banner">Clearance Sale</h3>
                                    <Link className="button" to="/shop">Shop Now</Link>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Product Categories Section */}
            <section className="section section-padding m-b-70">
              <div className="section-container">
                <div className="block block-product-cats slider round-border">
                  <div className="block-widget-wrap">
                    <div className="block-title"><h2>Top Categories</h2></div>
                    <div className="block-content">
                      <div className="product-cats-list">
                        <div className="row justify-content-center">
                          {categories.map((cat, idx) => (
                            <div key={idx} className="col-6 col-md-2-4 item item-product-cat mb-4" style={{ flex: '0 0 20%', maxWidth: '20%' }}>
                              <div className="item-product-cat-content text-center">
                                <Link to={`/shop?category=${cat.name}`}>
                                  <div className="item-image animation-horizontal" style={{ borderRadius: '50%', overflow: 'hidden' }}>
                                    <img width="258" height="258" src={cat.img} alt={cat.name} />
                                  </div>
                                </Link>
                                <div className="product-cat-content-info mt-2">
                                  <h2 className="item-title" style={{ fontSize: '18px' }}>
                                    <Link to={`/shop?category=${cat.name}`}>{cat.name}</Link>
                                  </h2>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Intro Section */}
            <section className="section background-img bg-img-1 m-b-70">
              <div className="block block-intro">
                <div className="row align-items-center">
                  <div className="col-md-5 section-column left">
                    <div className="intro-wrap p-5">
                      <h2 className="intro-title" style={{ fontSize: '38px', lineHeight: '1.2' }}>Handcrafted<br /> &amp; Ethically Sourced</h2>
                      <div className="intro-item mt-4">
                        <div className="icon">
                          <span className="wrap animation-horizontal">
                            <i className="icon-diamond" style={{ fontSize: '32px', color: '#a8863b' }}></i>
                          </span>
                        </div>
                        <div className="content">
                          <h3 className="title">FAIR PRICING</h3>
                          <div className="text">We cut out the middlemen and retail markup, giving you access to premium, handcrafted fine jewelry at transparent, honest prices.</div>
                        </div>
                      </div>
                      <div className="intro-item mt-3">
                        <div className="icon">
                          <span className="wrap animation-horizontal">
                            <i className="icon-star" style={{ fontSize: '32px', color: '#a8863b' }}></i>
                          </span>
                        </div>
                        <div className="content">
                          <h3 className="title">HIGH QUALITY</h3>
                          <div className="text">Our skilled artisans design every piece in-house. Using recycled metals and conflict-free stones to create beautiful, sustainable luxury.</div>
                        </div>
                      </div>
                      <div className="intro-btn mt-4">
                        <Link to="/about" className="button button-black button-arrow">LEARN MORE</Link>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-7 section-column right">
                    <Link to="/shop">
                      <img className="hover-opacity w-100" src="/media/banner/intro-1.jpg" alt="intro" style={{ objectFit: 'cover' }} />
                    </Link>
                  </div>
                </div>
              </div>
            </section>

            {/* Trending Products Section */}
            <section className="section section-padding m-b-70">
              <div className="section-container large">
                <div className="block block-products">
                  <div className="block-widget-wrap">
                    <div className="block-title text-center mb-5">
                      <h2>Trending Products</h2>
                    </div>
                    <div className="block-content">
                      <div className="products-list grid">
                        <div className="row">
                          {trendingProducts.map((product) => (
                            <div key={product.id} className="col-xl-3 col-lg-4 col-md-4 col-sm-6 col-6 item-product mb-4">
                              <ProductCard product={product} />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* New Arrivals Section */}
            <section className="section section-padding m-b-70">
              <div className="section-container large">
                <div className="block block-products">
                  <div className="block-widget-wrap">
                    <div className="block-title text-center mb-5">
                      <h2>New Arrivals</h2>
                    </div>
                    <div className="block-content">
                      <div className="products-list grid">
                        <div className="row">
                          {newProducts.map((product) => (
                            <div key={product.id} className="col-xl-3 col-lg-4 col-md-4 col-sm-6 col-6 item-product mb-4">
                              <ProductCard product={product} />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Brand Logo Section */}
            <section className="section section-padding m-b-70 border-top pt-5">
              <div className="section-container large">
                <div className="block block-brands">
                  <div className="block-widget-wrap">
                    <div className="row justify-content-center align-items-center">
                      {brands.map((logo, idx) => (
                        <div key={idx} className="col-4 col-md-2 text-center mb-4">
                          <div className="brand-image">
                            <img src={logo} alt={`Brand ${idx + 1}`} style={{ maxWidth: '120px', filter: 'grayscale(100%)', opacity: 0.6 }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>
            
            <NewsletterPopup />

          </div>
        </div>
      </div>
    </div>
  );
};
