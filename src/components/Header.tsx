import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { API_BASE_URL } from '../config/api';

export const Header: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    cartCount,
    removeFromCart,
    wishlist,
    user,
    logoutUser,
    isCartOpen,
    setCartOpen,
    isSearchOpen,
    setSearchOpen,
    loginUser,
  } = useShop();

  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  // State for login popup
  const [showLoginPopup, setShowLoginPopup] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  
  // Register state
  const [registerName, setRegisterName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [registerSuccess, setRegisterSuccess] = useState('');

  // Mobile menu state
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Search state
  const [searchQuery, setSearchQuery] = useState('');

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = await response.json();
      if (response.ok) {
        localStorage.setItem('mojuri_token', data.token);
        loginUser(data.user.email, data.user.id, data.user.role);
        setShowLoginPopup(false);
        setLoginEmail('');
        setLoginPassword('');
        if (data.user.role === 'admin') {
          navigate('/admin/dashboard');
        }
      } else {
        setLoginError(data.message || 'Login failed');
      }
    } catch (err) {
      console.error(err);
      setLoginError('Server error, make sure backend is running');
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setRegisterSuccess('');
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          name: registerName, 
          email: registerEmail, 
          password: registerPassword 
        }),
      });
      const data = await response.json();
      if (response.ok) {
        setRegisterSuccess('Registration successful! Please login.');
        setIsRegisterMode(false);
        setLoginEmail(registerEmail);
        setRegisterEmail('');
        setRegisterPassword('');
        setRegisterName('');
      } else {
        setLoginError(data.message || 'Registration failed');
      }
    } catch (err) {
      console.error(err);
      setLoginError('Server error, make sure backend is running');
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setSearchOpen(false);
      navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  return (
    <>
      <header
        id="site-header"
        className={`site-header header-v1 ${isHome ? 'color-white' : ''}`}
        style={{ position: isHome ? 'absolute' : 'relative', width: '100%', zIndex: 99 }}
      >
        {/* Mobile Header */}
        <div className="header-mobile">
          <div className="section-padding">
            <div className="section-container">
              <div className="row align-items-center">
                <div className="col-3 header-left">
                  <div className="navbar-header">
                    <button
                      type="button"
                      id="show-megamenu"
                      className={`navbar-toggle ${isMobileMenuOpen ? 'active' : ''}`}
                      onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
                    ></button>
                  </div>
                </div>
                <div className="col-6 header-center">
                  <div className="site-logo">
                    <Link to="/">
                      <img
                        width="400"
                        height="79"
                        src={isHome ? '/media/logo-white.png' : '/media/logo.png'}
                        alt="Mojuri"
                      />
                    </Link>
                  </div>
                </div>
                <div className="col-3 header-right d-flex justify-content-end align-items-center">
                  <div className="mojuri-topcart dropdown">
                    <div className="dropdown mini-cart top-cart">
                      <a
                        className="cart-icon"
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          setCartOpen(!isCartOpen);
                        }}
                      >
                        <div className="icons-cart">
                          <i className="icon-large-paper-bag"></i>
                          <span className="cart-count">{cartCount}</span>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile bottom navigation bar */}
          <div className="header-mobile-fixed">
            <div className="shop-page">
              <Link to="/shop">
                <i className="wpb-icon-shop"></i>
              </Link>
            </div>
            <div className="my-account">
              <div className="login-header">
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    if (user) {
                      navigate('/login');
                    } else {
                      setShowLoginPopup(!showLoginPopup);
                    }
                  }}
                >
                  <i className="wpb-icon-user"></i>
                </a>
              </div>
            </div>
            <div className="search-box">
              <div className="search-toggle" onClick={() => setSearchOpen(true)}>
                <i className="wpb-icon-magnifying-glass"></i>
              </div>
            </div>
            <div className="wishlist-box">
              <Link to="/wishlist">
                <i className="wpb-icon-heart"></i>
                {wishlist.length > 0 && <span className="count-wishlist">{wishlist.length}</span>}
              </Link>
            </div>
          </div>
        </div>

        {/* Desktop Header */}
        <div className="header-desktop">
          <div className="header-wrapper">
            <div className="section-padding">
              <div className="section-container large p-l-r">
                <div className="row align-items-center">
                  <div className="col-xl-3 col-lg-3 header-left">
                    <div className="site-logo">
                      <Link to="/">
                        <img
                          width="400"
                          height="140"
                          src={isHome ? '/media/logo-white.png' : '/media/logo.png'}
                          alt="Mojuri"
                        />
                      </Link>
                    </div>
                  </div>

                  <div className="col-xl-6 col-lg-6 text-center header-center">
                    <div className="site-navigation">
                      <nav id="main-navigation">
                        <ul id="menu-main-menu" className="menu">
                          {/* HOME Dropdown */}
                          <li className="level-0 menu-item menu-item-has-children">
                            <Link to="/">
                              <span className="menu-item-text">Home</span>
                            </Link>
                            <ul className="sub-menu">
                              <li>
                                <Link to="/"><span className="menu-item-text">Home Clean</span></Link>
                              </li>
                              <li>
                                <Link to="/"><span className="menu-item-text">Home Collection</span></Link>
                              </li>
                              <li>
                                <Link to="/"><span className="menu-item-text">Home Minimal</span></Link>
                              </li>
                              <li>
                                <Link to="/"><span className="menu-item-text">Home Modern</span></Link>
                              </li>
                              <li>
                                <Link to="/"><span className="menu-item-text">Home Parallax</span></Link>
                              </li>
                              <li>
                                <Link to="/"><span className="menu-item-text">Home Strong</span></Link>
                              </li>
                              <li>
                                <Link to="/"><span className="menu-item-text">Home Style</span></Link>
                              </li>
                              <li>
                                <Link to="/"><span className="menu-item-text">Home Unique</span></Link>
                              </li>
                            </ul>
                          </li>

                          {/* SHOP Dropdown */}
                          <li className="level-0 menu-item menu-item-has-children">
                            <Link to="/shop">
                              <span className="menu-item-text">Shop</span>
                            </Link>
                            <ul className="sub-menu">
                              <li className="level-1 menu-item menu-item-has-children">
                                <Link to="/shop"><span className="menu-item-text">Shop - Products</span></Link>
                                <ul className="sub-menu">
                                  <li>
                                    <Link to="/shop"><span className="menu-item-text">Shop Grid - Left Sidebar</span></Link>
                                  </li>
                                  <li>
                                    <Link to="/shop"><span className="menu-item-text">Shop List - Left Sidebar</span></Link>
                                  </li>
                                  <li>
                                    <Link to="/shop"><span className="menu-item-text">Shop Grid - Right Sidebar</span></Link>
                                  </li>
                                  <li>
                                    <Link to="/shop"><span className="menu-item-text">Shop List - Right Sidebar</span></Link>
                                  </li>
                                  <li>
                                    <Link to="/shop"><span className="menu-item-text">Shop Grid - No Sidebar</span></Link>
                                  </li>
                                </ul>
                              </li>
                              <li>
                                <Link to="/product/1"><span className="menu-item-text">Shop Details</span></Link>
                              </li>
                              <li>
                                <Link to="/cart"><span className="menu-item-text">Shop - Cart</span></Link>
                              </li>
                              <li>
                                <Link to="/checkout"><span className="menu-item-text">Shop - Checkout</span></Link>
                              </li>
                              <li>
                                <Link to="/wishlist"><span className="menu-item-text">Shop - Wishlist</span></Link>
                              </li>
                            </ul>
                          </li>

                          {/* BLOG Dropdown (Mega Menu) */}
                          <li className="level-0 menu-item menu-item-has-children mega-menu mega-menu-fullwidth align-center">
                            <Link to="/blog">
                              <span className="menu-item-text">Blog</span>
                            </Link>
                            <div className="sub-menu">
                              <div className="row text-left">
                                <div className="col-md-5">
                                  <div className="menu-section">
                                    <h2 className="sub-menu-title">Blog Category</h2>
                                    <ul className="menu-list">
                                      <li>
                                        <Link to="/blog"><span className="menu-item-text">Blog Grid - Left Sidebar</span></Link>
                                      </li>
                                      <li>
                                        <Link to="/blog"><span className="menu-item-text">Blog Grid - Right Sidebar</span></Link>
                                      </li>
                                      <li>
                                        <Link to="/blog"><span className="menu-item-text">Blog List - Left Sidebar</span></Link>
                                      </li>
                                      <li>
                                        <Link to="/blog"><span className="menu-item-text">Blog List - Right Sidebar</span></Link>
                                      </li>
                                      <li>
                                        <Link to="/blog"><span className="menu-item-text">Blog Grid - No Sidebar</span></Link>
                                      </li>
                                    </ul>
                                  </div>

                                  <div className="menu-section">
                                    <h2 className="sub-menu-title">Blog Details</h2>
                                    <ul className="menu-list">
                                      <li>
                                        <Link to="/blog"><span className="menu-item-text">Blog Details - Left Sidebar</span></Link>
                                      </li>
                                      <li>
                                        <Link to="/blog"><span className="menu-item-text">Blog Details - Right Sidebar</span></Link>
                                      </li>
                                      <li>
                                        <Link to="/blog"><span className="menu-item-text">Blog Details - No Sidebar</span></Link>
                                      </li>
                                    </ul>
                                  </div>
                                </div>
                                <div className="col-md-7">
                                  <div className="menu-section">
                                    <h2 className="sub-menu-title">Recent Posts</h2>
                                    <div className="block block-posts recent-posts p-t-5">
                                      <ul className="posts-list list-unstyled">
                                        <li className="post-item d-flex gap-3 mb-3">
                                          <Link to="/blog/how-to-choose-the-perfect-diamond-ring" className="post-image" style={{ width: '80px', flexShrink: 0 }}>
                                            <img src="/media/blog/1.jpg" alt="Blog 1" className="img-fluid" />
                                          </Link>
                                          <div className="post-content">
                                            <h2 className="post-title" style={{ fontSize: '15px', margin: '0 0 5px' }}>
                                              <Link to="/blog/how-to-choose-the-perfect-diamond-ring" style={{ color: '#000' }}>How to Choose the Perfect Diamond Ring</Link>
                                            </h2>
                                            <div className="post-time" style={{ fontSize: '12px', color: '#999' }}>
                                              <span className="post-date">May 30, 2026</span>
                                              <span className="post-comment" style={{ marginLeft: '10px' }}>4 Comments</span>
                                            </div>
                                          </div>
                                        </li>
                                        <li className="post-item d-flex gap-3 mb-3">
                                          <Link to="/blog/top-jewelry-trends-for-summer-2026" className="post-image" style={{ width: '80px', flexShrink: 0 }}>
                                            <img src="/media/blog/2.jpg" alt="Blog 2" className="img-fluid" />
                                          </Link>
                                          <div className="post-content">
                                            <h2 className="post-title" style={{ fontSize: '15px', margin: '0 0 5px' }}>
                                              <Link to="/blog/top-jewelry-trends-for-summer-2026" style={{ color: '#000' }}>Top Jewelry Trends for Summer 2026</Link>
                                            </h2>
                                            <div className="post-time" style={{ fontSize: '12px', color: '#999' }}>
                                              <span className="post-date">Jun 24, 2026</span>
                                              <span className="post-comment" style={{ marginLeft: '10px' }}>2 Comments</span>
                                            </div>
                                          </div>
                                        </li>
                                        <li className="post-item d-flex gap-3">
                                          <Link to="/blog" className="post-image" style={{ width: '80px', flexShrink: 0 }}>
                                            <img src="/media/blog/3.jpg" alt="Blog 3" className="img-fluid" />
                                          </Link>
                                          <div className="post-content">
                                            <h2 className="post-title" style={{ fontSize: '15px', margin: '0 0 5px' }}>
                                              <Link to="/blog" style={{ color: '#000' }}>Explore All Mojuri Stories & Trends</Link>
                                            </h2>
                                            <div className="post-time" style={{ fontSize: '12px', color: '#999' }}>
                                              <span className="post-date">Jun 25, 2026</span>
                                              <span className="post-comment" style={{ marginLeft: '10px' }}>1 Comment</span>
                                            </div>
                                          </div>
                                        </li>
                                      </ul>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </li>

                          {/* PAGES Dropdown */}
                          <li className="level-0 menu-item menu-item-has-children">
                            <a href="#" onClick={(e) => e.preventDefault()}>
                              <span className="menu-item-text">Pages</span>
                            </a>
                            <ul className="sub-menu">
                              <li>
                                <Link to="/about">
                                  <span className="menu-item-text">About Us</span>
                                </Link>
                              </li>
                              <li>
                                <Link to="/contact">
                                  <span className="menu-item-text">Contact</span>
                                </Link>
                              </li>
                              <li>
                                <Link to="/faq">
                                  <span className="menu-item-text">FAQ</span>
                                </Link>
                              </li>
                              {user ? (
                                <>
                                  <li>
                                    <Link to="/login">
                                      <span className="menu-item-text">My Account</span>
                                    </Link>
                                  </li>
                                </>
                              ) : (
                                <>
                                  <li>
                                    <Link to="/login">
                                      <span className="menu-item-text">Login / Register</span>
                                    </Link>
                                  </li>
                                  <li>
                                    <Link to="/forgot-password">
                                      <span className="menu-item-text">Forgot Password</span>
                                    </Link>
                                  </li>
                                </>
                              )}
                            </ul>
                          </li>
                          
                          <li className="level-0 menu-item">
                            <Link to="/contact">
                              <span className="menu-item-text">Contact</span>
                            </Link>
                          </li>
                        </ul>
                      </nav>
                    </div>
                  </div>

                  <div className="col-xl-3 col-lg-3 header-right">
                    <div className="header-page-link">
                      {/* Admin Button Link */}
                      <Link to="/admin/dashboard" className="admin-header-btn">
                        Admin
                      </Link>

                      {/* Search Toggle */}
                      <div className="search-box">
                        <div className="search-toggle" onClick={() => setSearchOpen(true)}>
                          <i className="icon-search"></i>
                        </div>
                      </div>

                      {/* Login Dropdown Popup */}
                      <div
                        className="login-header icon"
                        onMouseEnter={() => setShowLoginPopup(true)}
                        onMouseLeave={() => setShowLoginPopup(false)}
                      >
                        <a
                          className="active-login"
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            navigate('/login');
                          }}
                        >
                          <i className="icon-user"></i>
                        </a>
                        
                        {showLoginPopup && (
                          <div className="form-login-register" style={{ display: 'block', opacity: 1, visibility: 'visible', top: '100%' }}>
                            <div className="box-form-login">
                              <div className="box-content">
                                {user ? (
                                  <div className="logged-in-box p-3 text-center" style={{ color: '#000' }}>
                                    <p className="mb-2">Hello, <strong>{user.email}</strong></p>
                                    <div className="d-flex flex-column gap-2 mt-2">
                                      <Link to="/login" className="button btn btn-primary btn-sm mb-2" onClick={() => setShowLoginPopup(false)}>
                                        My Account
                                      </Link>
                                      <button className="button btn btn-default btn-sm w-100" onClick={() => { logoutUser(); setShowLoginPopup(false); }}>
                                        Logout
                                      </button>
                                    </div>
                                  </div>
                                ) : !isRegisterMode ? (
                                  <div className="form-login active">
                                    <form onSubmit={handleLoginSubmit} className="login">
                                      <h2>Sign in</h2>
                                      {loginError && <p style={{ color: 'red', fontSize: '12px' }}>{loginError}</p>}
                                      {registerSuccess && <p style={{ color: 'green', fontSize: '12px' }}>{registerSuccess}</p>}
                                      <div className="content">
                                        <div className="username">
                                          <input
                                            type="email"
                                            required
                                            className="input-text"
                                            placeholder="Your email"
                                            value={loginEmail}
                                            onChange={(e) => setLoginEmail(e.target.value)}
                                            style={{ color: '#000' }}
                                          />
                                        </div>
                                        <div className="password">
                                          <input
                                            type="password"
                                            required
                                            className="input-text"
                                            placeholder="Password"
                                            value={loginPassword}
                                            onChange={(e) => setLoginPassword(e.target.value)}
                                            style={{ color: '#000' }}
                                          />
                                        </div>
                                        <div className="rememberme-lost">
                                          <div className="lost_password">
                                            <Link to="/forgot-password" onClick={() => setShowLoginPopup(false)}>Lost your password?</Link>
                                          </div>
                                        </div>
                                        <div className="button-login">
                                          <input type="submit" className="button" value="Login" />
                                        </div>
                                        <div
                                          className="button-next-reregister"
                                          onClick={() => setIsRegisterMode(true)}
                                          style={{ cursor: 'pointer', textAlign: 'center', marginTop: '10px' }}
                                        >
                                          Create An Account
                                        </div>
                                      </div>
                                    </form>
                                  </div>
                                ) : (
                                  <div className="form-register active">
                                    <form onSubmit={handleRegisterSubmit} className="register">
                                      <h2>REGISTER</h2>
                                      {loginError && <p style={{ color: 'red', fontSize: '12px' }}>{loginError}</p>}
                                      <div className="content">
                                        <div className="username">
                                          <input
                                            type="text"
                                            required
                                            className="input-text"
                                            placeholder="Full Name"
                                            value={registerName}
                                            onChange={(e) => setRegisterName(e.target.value)}
                                            style={{ color: '#000' }}
                                          />
                                        </div>
                                        <div className="email">
                                          <input
                                            type="email"
                                            required
                                            className="input-text"
                                            placeholder="Email"
                                            value={registerEmail}
                                            onChange={(e) => setRegisterEmail(e.target.value)}
                                            style={{ color: '#000' }}
                                          />
                                        </div>
                                        <div className="password">
                                          <input
                                            type="password"
                                            required
                                            className="input-text"
                                            placeholder="Password"
                                            value={registerPassword}
                                            onChange={(e) => setRegisterPassword(e.target.value)}
                                            style={{ color: '#000' }}
                                          />
                                        </div>
                                        <div className="button-register">
                                          <input type="submit" className="button" value="Register" />
                                        </div>
                                        <div
                                          className="button-next-login"
                                          onClick={() => setIsRegisterMode(false)}
                                          style={{ cursor: 'pointer', textAlign: 'center', marginTop: '10px' }}
                                        >
                                          Already have an account
                                        </div>
                                      </div>
                                    </form>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Wishlist */}
                      <div className="wishlist-box">
                        <Link to="/wishlist">
                          <i className="icon-heart"></i>
                          {wishlist.length > 0 && <span className="count-wishlist">{wishlist.length}</span>}
                        </Link>
                      </div>

                      {/* Mini Cart Popup Trigger */}
                      <div className="mojuri-topcart dropdown light">
                        <div className={`dropdown mini-cart top-cart ${isCartOpen ? 'show' : ''}`}>
                          <a
                            className="dropdown-toggle cart-icon"
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              setCartOpen(!isCartOpen);
                            }}
                          >
                            <div className="icons-cart">
                              <i className="icon-large-paper-bag"></i>
                              <span className="cart-count">{cartCount}</span>
                            </div>
                          </a>

                          {isCartOpen && (
                            <div
                              className="dropdown-menu cart-popup show"
                              style={{ display: 'block', right: 0, left: 'auto', width: '350px' }}
                              onMouseLeave={() => setCartOpen(false)}
                            >
                              {cart.length === 0 ? (
                                <div className="cart-empty-wrap">
                                  <ul className="cart-list">
                                    <li className="empty">
                                      <span>No products in the cart.</span>
                                      <Link
                                        className="go-shop"
                                        to="/shop"
                                        onClick={() => setCartOpen(false)}
                                      >
                                        GO TO SHOP<i aria-hidden="true" className="arrow_right"></i>
                                      </Link>
                                    </li>
                                  </ul>
                                </div>
                              ) : (
                                <div className="cart-list-wrap">
                                  <ul className="cart-list">
                                    {cart.map((item) => (
                                      <li key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`} className="mini-cart-item">
                                        <a
                                          href="#"
                                          className="remove"
                                          title="Remove this item"
                                          onClick={(e) => {
                                            e.preventDefault();
                                            removeFromCart(item.product.id);
                                          }}
                                        >
                                          <i className="icon_close"></i>
                                        </a>
                                        <Link
                                          to={`/product/${item.product.id}`}
                                          className="product-image"
                                          onClick={() => setCartOpen(false)}
                                        >
                                          <img
                                            width="600"
                                            height="600"
                                            src={item.product.image}
                                            alt={item.product.name}
                                          />
                                        </Link>
                                        <Link
                                          to={`/product/${item.product.id}`}
                                          className="product-name"
                                          onClick={() => setCartOpen(false)}
                                        >
                                          {item.product.name}
                                        </Link>
                                        <div className="quantity">Qty: {item.quantity}</div>
                                        <div className="price">${item.product.price.toFixed(2)}</div>
                                      </li>
                                    ))}
                                  </ul>
                                  <div className="total-cart">
                                    <div className="title-total">Total: </div>
                                    <div className="total-price">
                                      <span>${cartSubtotal.toFixed(2)}</span>
                                    </div>
                                  </div>
                                  <div className="free-ship">
                                    {cartSubtotal >= 400 ? (
                                      <div className="title-ship">You enjoy <strong>FREE Shipping!</strong></div>
                                    ) : (
                                      <div className="title-ship">
                                        Buy <strong>${(400 - cartSubtotal).toFixed(2)}</strong> more to enjoy <strong>FREE Shipping</strong>
                                      </div>
                                    )}
                                    <div className="total-percent">
                                      <div className="percent" style={{ width: `${Math.min(100, (cartSubtotal / 400) * 100)}%` }}></div>
                                    </div>
                                  </div>
                                  <div className="buttons">
                                    <Link
                                      to="/cart"
                                      className="button btn view-cart btn-primary"
                                      onClick={() => setCartOpen(false)}
                                    >
                                      View cart
                                    </Link>
                                    <Link
                                      to="/checkout"
                                      className="button btn checkout btn-default"
                                      onClick={() => setCartOpen(false)}
                                    >
                                      Check out
                                    </Link>
                                  </div>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation Overlay */}
      {isMobileMenuOpen && (
        <div className="site-mobile-navigation active" style={{ display: 'block' }}>
          <span
            id="remove-megamenu"
            className="remove-megamenu icon-remove"
            onClick={() => setMobileMenuOpen(false)}
          >
            Close
          </span>
          <nav className="mmenu-inner">
            <ul className="menu">
              <li>
                <Link to="/" onClick={() => setMobileMenuOpen(false)}>Home</Link>
              </li>
              <li>
                <Link to="/shop" onClick={() => setMobileMenuOpen(false)}>Shop</Link>
              </li>
              <li>
                <Link to="/blog" onClick={() => setMobileMenuOpen(false)}>Blog</Link>
              </li>
              <li>
                <Link to="/about" onClick={() => setMobileMenuOpen(false)}>About Us</Link>
              </li>
              <li>
                <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
              </li>
              <li>
                <Link to="/faq" onClick={() => setMobileMenuOpen(false)}>FAQ</Link>
              </li>
              <li>
                <Link 
                  to="/admin/dashboard" 
                  onClick={() => setMobileMenuOpen(false)}
                  style={{ color: '#c19b5e', fontWeight: 'bold' }}
                >
                  Admin Dashboard
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      )}

      {/* Search Overlay */}
      {isSearchOpen && (
        <div className="search-overlay search-visible">
          <div className="close-search" onClick={() => setSearchOpen(false)}></div>
          <div className="search-form-wrap">
            <form role="search" method="get" className="search-form" onSubmit={handleSearchSubmit}>
              <input
                type="search"
                className="search-field"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
              <button type="submit" className="search-submit">
                <i className="icon-search"></i>
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
