import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { API_BASE_URL } from '../config/api';
import type { Product } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';

export const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart, toggleWishlist, isInWishlist, products } = useShop();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  
  // Selection state
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  
  // Tab state
  const [activeTab, setActiveTab] = useState<'desc' | 'info' | 'reviews'>('desc');

  // Fetch product detail from API
  useEffect(() => {
    const fetchProductDetail = async () => {
      setLoading(true);
      try {
        const response = await fetch(`${API_BASE_URL}/products/${id}`);
        if (response.ok) {
          const data = await response.json();
          
          // Map MongoDB schema to Frontend legacy model
          const mappedProduct = {
            id: data._id || data.id,
            name: data.name,
            price: data.salePrice && data.salePrice > 0 ? data.salePrice : data.price,
            originalPrice: data.price,
            rating: data.rating || 5,
            reviewsCount: data.reviewsCount || 0,
            category: data.category,
            image: data.thumbnail,
            hoverImage: data.gallery && data.gallery.length > 1 ? data.gallery[1] : data.thumbnail,
            sku: data.slug || data._id,
            description: data.description || '',
            sizes: data.sizes || ['S', 'M', 'L'],
            colors: data.colors || ['#d4b55c', '#c0c0c0'],
            hot: data.isTrending || false,
            onSale: !!(data.salePrice && data.salePrice < data.price)
          };
          
          setProduct(mappedProduct as any);
          
          // Set default size/color
          if (mappedProduct.sizes?.length > 0) setSelectedSize(mappedProduct.sizes[0]);
          if (mappedProduct.colors?.length > 0) setSelectedColor(mappedProduct.colors[0]);
        } else {
          setProduct(null);
        }
      } catch (err) {
        console.error('Failed to fetch product details:', err);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProductDetail();
      // Scroll to top
      window.scrollTo(0, 0);
    }
  }, [id]);

  if (loading) {
    return (
      <div className="text-center my-5 p-5">
        <div className="spinner-border text-warning" role="status">
          <span className="visually-hidden">Loading product details...</span>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center my-5 p-5">
        <h2>Product Not Found</h2>
        <p>The product you are looking for does not exist or has been removed.</p>
        <Link to="/shop" className="button btn btn-dark mt-3">Back to Shop</Link>
      </div>
    );
  }

  const handleAddToCart = (e: React.FormEvent) => {
    e.preventDefault();
    addToCart(product, quantity, selectedSize, selectedColor);
  };

  // Get 4 related products (same category, excluding current product)
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div id="site-main" className="site-main">
      <div id="main-content" className="main-content">
        <div id="primary" className="content-area">
          
          {/* Breadcrumb path */}
          <div className="section-padding py-3 border-bottom mb-4">
            <div className="section-container large">
              <div className="breadcrumb" style={{ fontSize: '14px', margin: 0 }}>
                <Link to="/" style={{ color: '#666' }}>Home</Link>
                <span className="mx-2" style={{ color: '#ccc' }}>/</span>
                <Link to={`/shop?category=${product.category}`} style={{ color: '#666' }}>{product.category}</Link>
                <span className="mx-2" style={{ color: '#ccc' }}>/</span>
                <span className="active" style={{ color: '#a8863b' }}>{product.name}</span>
              </div>
            </div>
          </div>

          <div className="section-padding">
            <div className="section-container large">
              <div className="row">
                
                {/* Images column (Left) */}
                <div className="col-lg-7 col-md-12 col-12 mb-4">
                  <div className="product-images-slider">
                    <div className="row">
                      {/* Main image container */}
                      <div className="col-12">
                        <div className="main-image-container border p-3 text-center" style={{ backgroundColor: '#fff', overflow: 'hidden' }}>
                          <img
                            src={product.image}
                            alt={product.name}
                            className="img-fluid"
                            style={{ maxHeight: '550px', objectFit: 'contain' }}
                          />
                        </div>
                      </div>
                      
                      {/* Thumbnail references */}
                      <div className="col-12 mt-3">
                        <div className="d-flex gap-3 justify-content-center">
                          <div className="border p-2" style={{ width: '80px', height: '80px', cursor: 'pointer' }}>
                            <img src={product.image} alt="Thumbnail 1" className="img-fluid h-100" style={{ objectFit: 'contain' }} />
                          </div>
                          {product.hoverImage && (
                            <div className="border p-2" style={{ width: '80px', height: '80px', cursor: 'pointer' }}>
                              <img src={product.hoverImage} alt="Thumbnail 2" className="img-fluid h-100" style={{ objectFit: 'contain' }} />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Details column (Right) */}
                <div className="col-lg-5 col-md-12 col-12 product-info">
                  <h1 className="title" style={{ fontSize: '32px', marginBottom: '15px' }}>{product.name}</h1>
                  
                  <span className="price mb-3 d-block" style={{ fontSize: '24px' }}>
                    {product.originalPrice > product.price ? (
                      <>
                        <del aria-hidden="true" style={{ color: '#999', marginRight: '10px' }}>
                          <span>${product.originalPrice.toFixed(2)}</span>
                        </del>
                        <ins style={{ color: '#a8863b', textDecoration: 'none' }}>
                          <span>${product.price.toFixed(2)}</span>
                        </ins>
                      </>
                    ) : (
                      <span>${product.price.toFixed(2)}</span>
                    )}
                  </span>

                  <div className="rating mb-3 d-flex align-items-center">
                    <div className={`star star-${product.rating}`} style={{ marginRight: '10px' }}></div>
                    <span className="count" style={{ fontSize: '14px', color: '#666' }}>
                      ({product.reviewsCount} customer reviews)
                    </span>
                  </div>

                  <div className="description mb-4" style={{ fontSize: '15px', color: '#666', lineHeight: '1.6' }}>
                    <p>{product.description}</p>
                  </div>

                  {/* Size Selector */}
                  {product.sizes?.length > 0 && (
                    <div className="variations mb-3">
                      <table style={{ width: '100%' }}>
                        <tbody>
                          <tr>
                            <td className="label" style={{ width: '80px', fontWeight: 'bold', fontSize: '14px' }}>Size</td>
                            <td className="attributes">
                              <ul className="text d-flex gap-2 list-unstyled mb-0">
                                {product.sizes.map((sz) => (
                                  <li
                                    key={sz}
                                    onClick={() => setSelectedSize(sz)}
                                    className={selectedSize === sz ? 'active' : ''}
                                    style={{
                                      cursor: 'pointer',
                                      padding: '6px 14px',
                                      border: selectedSize === sz ? '2px solid #a8863b' : '1px solid #ddd',
                                      backgroundColor: selectedSize === sz ? '#f9f6f0' : '#fff',
                                      fontSize: '14px',
                                      color: '#000'
                                    }}
                                  >
                                    <span>{sz}</span>
                                  </li>
                                ))}
                              </ul>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Color Selector */}
                  {product.colors?.length > 0 && (
                    <div className="variations mb-4">
                      <table style={{ width: '100%' }}>
                        <tbody>
                          <tr>
                            <td className="label" style={{ width: '80px', fontWeight: 'bold', fontSize: '14px' }}>Color</td>
                            <td className="attributes">
                              <ul className="colors d-flex gap-2 list-unstyled mb-0">
                                {product.colors.map((col) => (
                                  <li
                                    key={col}
                                    onClick={() => setSelectedColor(col)}
                                    className={selectedColor === col ? 'active' : ''}
                                    style={{
                                      cursor: 'pointer',
                                      width: '26px',
                                      height: '26px',
                                      borderRadius: '50%',
                                      backgroundColor: col,
                                      border: selectedColor === col ? '3px double #000' : '1px solid #ccc',
                                    }}
                                  ></li>
                                ))}
                              </ul>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Quantity and Cart button */}
                  <form onSubmit={handleAddToCart} className="cart-form mt-4">
                    <div className="buttons d-flex align-items-center gap-3">
                      <div className="quantity d-flex align-items-center border" style={{ height: '45px' }}>
                        <button
                          type="button"
                          className="minus px-3"
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                          style={{ background: 'none', border: 'none', outline: 'none' }}
                        >
                          -
                        </button>
                        <input
                          type="number"
                          className="qty text-center"
                          value={quantity}
                          onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                          style={{ width: '40px', border: 'none', outline: 'none' }}
                        />
                        <button
                          type="button"
                          className="plus px-3"
                          onClick={() => setQuantity(quantity + 1)}
                          style={{ background: 'none', border: 'none', outline: 'none' }}
                        >
                          +
                        </button>
                      </div>
                      
                      <div className="btn-add-to-cart flex-grow-1">
                        <button
                          type="submit"
                          className="button btn-dark w-100"
                          style={{ height: '45px', border: 'none', letterSpacing: '1px', fontWeight: 'bold' }}
                        >
                          ADD TO CART
                        </button>
                      </div>
                    </div>
                  </form>

                  {/* Actions (Wishlist & Compare) */}
                  <div className="d-flex gap-4 mt-4 pt-3 border-top" style={{ fontSize: '14px' }}>
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        toggleWishlist(product);
                      }}
                      style={{ color: isInWishlist(product.id) ? '#a8863b' : '#333', fontWeight: isInWishlist(product.id) ? 'bold' : 'normal' }}
                    >
                      <i className="icon-heart mr-2"></i>
                      {isInWishlist(product.id) ? 'In Wishlist' : 'Add to Wishlist'}
                    </a>
                    <a href="#" onClick={(e) => e.preventDefault()} style={{ color: '#333' }}>
                      <i className="icon-arrows mr-2"></i> Compare
                    </a>
                  </div>

                  {/* Product Meta */}
                  <div className="product-meta mt-4 pt-3 border-top" style={{ fontSize: '14px', color: '#666' }}>
                    <span className="sku-wrapper d-block mb-1">SKU: <span className="sku text-dark">{product.sku}</span></span>
                    <span className="posted-in d-block mb-1">Category: <Link to={`/shop?category=${product.category}`} className="text-dark">{product.category}</Link></span>
                    <span className="tagged-as d-block">Tags: <span className="text-dark">Hot, Trend, Jewelry</span></span>
                  </div>

                </div>

              </div>
            </div>
          </div>

          {/* Product Tabs Details */}
          <div className="product-tabs border-top mt-5 pt-4">
            <div className="section-padding">
              <div className="section-container large">
                <div className="product-tabs-wrap">
                  
                  {/* Tabs headers */}
                  <ul className="nav nav-tabs border-bottom mb-4 d-flex gap-4 list-unstyled" role="tablist">
                    <li className="nav-item">
                      <a
                        className={`nav-link pb-2 ${activeTab === 'desc' ? 'active font-weight-bold text-dark border-bottom border-dark' : 'text-muted'}`}
                        href="#"
                        onClick={(e) => { e.preventDefault(); setActiveTab('desc'); }}
                        style={{ borderBottom: activeTab === 'desc' ? '2px solid #000' : 'none', display: 'block' }}
                      >
                        Description
                      </a>
                    </li>
                    <li className="nav-item">
                      <a
                        className={`nav-link pb-2 ${activeTab === 'info' ? 'active font-weight-bold text-dark border-bottom border-dark' : 'text-muted'}`}
                        href="#"
                        onClick={(e) => { e.preventDefault(); setActiveTab('info'); }}
                        style={{ borderBottom: activeTab === 'info' ? '2px solid #000' : 'none', display: 'block' }}
                      >
                        Additional information
                      </a>
                    </li>
                    <li className="nav-item">
                      <a
                        className={`nav-link pb-2 ${activeTab === 'reviews' ? 'active font-weight-bold text-dark border-bottom border-dark' : 'text-muted'}`}
                        href="#"
                        onClick={(e) => { e.preventDefault(); setActiveTab('reviews'); }}
                        style={{ borderBottom: activeTab === 'reviews' ? '2px solid #000' : 'none', display: 'block' }}
                      >
                        Reviews ({product.reviewsCount})
                      </a>
                    </li>
                  </ul>

                  {/* Tab content panels */}
                  <div className="tab-content" style={{ fontSize: '15px', color: '#666', lineHeight: '1.7' }}>
                    {activeTab === 'desc' && (
                      <div className="tab-pane fade show active">
                        <p>{product.description}</p>
                        <p>Our jewelry is crafted from high-quality sterling silver and gold plating. Each piece is designed in-house and hand-finished by master craftsmen to guarantee excellence in details and brilliance.</p>
                      </div>
                    )}
                    
                    {activeTab === 'info' && (
                      <div className="tab-pane fade show active">
                        <table className="table table-bordered" style={{ maxWidth: '500px' }}>
                          <tbody>
                            <tr>
                              <th style={{ width: '150px' }}>SKU</th>
                              <td>{product.sku}</td>
                            </tr>
                            <tr>
                              <th>Weight</th>
                              <td>0.05 kg</td>
                            </tr>
                            <tr>
                              <th>Dimensions</th>
                              <td>1.5 x 1.5 x 0.8 cm</td>
                            </tr>
                            <tr>
                              <th>Material</th>
                              <td>Sterling Silver 925, 18k Yellow Gold, Gemstones</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    )}

                    {activeTab === 'reviews' && (
                      <div className="tab-pane fade show active">
                        <div className="reviews-section">
                          <h4 className="mb-3 text-dark">Customer Reviews</h4>
                          {product.reviewsCount === 0 ? (
                            <p>There are no reviews for this product yet. Be the first to write a review!</p>
                          ) : (
                            <div className="review-item mb-4 p-3 border rounded" style={{ backgroundColor: '#fdfbfa' }}>
                              <div className="d-flex justify-content-between align-items-center mb-2">
                                <strong className="text-dark">Trung Nguyen</strong>
                                <span className="text-muted" style={{ fontSize: '12px' }}>June 25, 2026</span>
                              </div>
                              <div className="rating mb-2">
                                <div className="star star-5"></div>
                              </div>
                              <p className="mb-0">The design is absolutely stunning and matches 100% with the description. Fast delivery and perfect gift packaging!</p>
                            </div>
                          )}
                          
                          {/* Review form */}
                          <div className="add-review mt-5 border-top pt-4">
                            <h4 className="text-dark">Add a review</h4>
                            <p style={{ fontSize: '14px' }}>Your email address will not be published. Required fields are marked *</p>
                            <form className="row g-3 mt-2" onSubmit={(e) => e.preventDefault()}>
                              <div className="col-12 mb-3">
                                <label className="form-label text-dark font-weight-bold">Your rating *</label>
                                <div className="stars-input d-flex gap-2" style={{ fontSize: '20px', color: '#ccc', cursor: 'pointer' }}>
                                  <i className="fa fa-star text-warning"></i>
                                  <i className="fa fa-star text-warning"></i>
                                  <i className="fa fa-star text-warning"></i>
                                  <i className="fa fa-star text-warning"></i>
                                  <i className="fa fa-star text-warning"></i>
                                </div>
                              </div>
                              <div className="col-12 mb-3">
                                <label className="form-label text-dark font-weight-bold">Your review *</label>
                                <textarea className="form-control" rows={4} placeholder="Write your review here..." required style={{ border: '1px solid #ddd', outline: 'none' }}></textarea>
                              </div>
                              <div className="col-md-6 mb-3">
                                <label className="form-label text-dark font-weight-bold">Name *</label>
                                <input type="text" className="form-control" required style={{ border: '1px solid #ddd', outline: 'none' }} />
                              </div>
                              <div className="col-md-6 mb-3">
                                <label className="form-label text-dark font-weight-bold">Email *</label>
                                <input type="email" className="form-control" required style={{ border: '1px solid #ddd', outline: 'none' }} />
                              </div>
                              <div className="col-12 mt-3">
                                <button type="submit" className="button btn btn-dark">SUBMIT REVIEW</button>
                              </div>
                            </form>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                </div>
              </div>
            </div>
          </div>

          {/* Related Products Grid */}
          {relatedProducts.length > 0 && (
            <div className="related-products mt-5 pt-5 border-top">
              <div className="section-padding">
                <div className="section-container large">
                  <div className="block block-products">
                    <div className="block-title mb-4">
                      <h2>Related Products</h2>
                    </div>
                    <div className="products-list grid">
                      <div className="row">
                        {relatedProducts.map((p) => (
                          <div key={p.id} className="col-xl-3 col-lg-3 col-md-4 col-sm-6 col-6 item-product mb-4">
                            <ProductCard product={p} />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
