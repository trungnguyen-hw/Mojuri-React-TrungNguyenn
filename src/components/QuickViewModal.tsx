import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';

export const QuickViewModal: React.FC = () => {
  const { quickViewProduct, setQuickViewProduct, addToCart } = useShop();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');

  if (!quickViewProduct) return null;

  // Initialize size and color selections
  if (!selectedSize && quickViewProduct.sizes.length > 0) {
    setSelectedSize(quickViewProduct.sizes[0]);
  }
  if (!selectedColor && quickViewProduct.colors.length > 0) {
    setSelectedColor(quickViewProduct.colors[0]);
  }

  const handleClose = (e: React.MouseEvent) => {
    e.preventDefault();
    setQuickViewProduct(null);
    setQuantity(1);
    setSelectedSize('');
    setSelectedColor('');
  };

  const handleAddToCart = (e: React.FormEvent) => {
    e.preventDefault();
    addToCart(quickViewProduct, quantity, selectedSize, selectedColor);
    setQuickViewProduct(null);
    setQuantity(1);
    setSelectedSize('');
    setSelectedColor('');
  };

  return (
    <div className="quickview-popup" style={{ display: 'block', opacity: 1, visibility: 'visible' }}>
      <div id="quickview-container">
        <div className="quickview-container">
          <a href="#" className="quickview-close" onClick={handleClose}></a>
          <div className="quickview-notices-wrapper"></div>
          <div className="product single-product product-type-simple">
            <div className="product-detail">
              <div className="row">
                <div className="col-md-6 img-quickview">
                  <div className="product-images-slider">
                    <div id="quickview-slick-carousel">
                      <div className="images">
                        <div className="scroll-image">
                          <div className="slick-wrap">
                            <div className="slick-sliders image-additional">
                              <div className="img-thumbnail slick-slide">
                                <a href="#" onClick={(e) => e.preventDefault()} className="image-scroll" title="">
                                  <img
                                    width="900"
                                    height="900"
                                    src={quickViewProduct.image}
                                    alt={quickViewProduct.name}
                                  />
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-6 quickview-single-info">
                  <div className="product-content-detail entry-summary">
                    <h1 className="product-title entry-title">{quickViewProduct.name}</h1>
                    <div className="price-single">
                      <div className="price">
                        {quickViewProduct.originalPrice > quickViewProduct.price && (
                          <del>
                            <span>${quickViewProduct.originalPrice.toFixed(2)}</span>
                          </del>
                        )}
                        <span>${quickViewProduct.price.toFixed(2)}</span>
                      </div>
                    </div>
                    <div className="product-rating">
                      <div className="star-rating" role="img" aria-label={`Rated ${quickViewProduct.rating} out of 5`}>
                        <span style={{ width: `${(quickViewProduct.rating / 5) * 100}%` }}>
                          Rated <strong className="rating">{quickViewProduct.rating}</strong> out of 5
                        </span>
                      </div>
                      <a href="#" className="review-link" onClick={(e) => e.preventDefault()}>
                        (<span className="count">{quickViewProduct.reviewsCount}</span> customer reviews)
                      </a>
                    </div>
                    <div className="description">
                      <p>{quickViewProduct.description}</p>
                    </div>

                    {/* Size Selector */}
                    {quickViewProduct.sizes.length > 0 && (
                      <div className="variations mb-3">
                        <table cellSpacing="0" style={{ width: '100%' }}>
                          <tbody>
                            <tr>
                              <td className="label" style={{ width: '80px', fontWeight: 'bold' }}>Size</td>
                              <td className="attributes">
                                <ul className="text d-flex gap-2 list-unstyled mb-0">
                                  {quickViewProduct.sizes.map((sz) => (
                                    <li
                                      key={sz}
                                      onClick={() => setSelectedSize(sz)}
                                      className={selectedSize === sz ? 'active' : ''}
                                      style={{
                                        cursor: 'pointer',
                                        padding: '5px 12px',
                                        border: selectedSize === sz ? '2px solid #a8863b' : '1px solid #ddd',
                                        backgroundColor: selectedSize === sz ? '#f9f6f0' : '#fff',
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
                    {quickViewProduct.colors.length > 0 && (
                      <div className="variations mb-3">
                        <table cellSpacing="0" style={{ width: '100%' }}>
                          <tbody>
                            <tr>
                              <td className="label" style={{ width: '80px', fontWeight: 'bold' }}>Color</td>
                              <td className="attributes">
                                <ul className="colors d-flex gap-2 list-unstyled mb-0">
                                  {quickViewProduct.colors.map((col) => (
                                    <li
                                      key={col}
                                      onClick={() => setSelectedColor(col)}
                                      className={selectedColor === col ? 'active' : ''}
                                      style={{
                                        cursor: 'pointer',
                                        width: '24px',
                                        height: '24px',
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

                    <form className="cart" onSubmit={handleAddToCart}>
                      <div className="quantity-button">
                        <div className="quantity">
                          <button
                            type="button"
                            className="minus"
                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                          >
                            -
                          </button>
                          <input
                            type="number"
                            className="input-text qty text"
                            step="1"
                            min="1"
                            name="quantity"
                            value={quantity}
                            onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                            title="Qty"
                            size={4}
                            placeholder=""
                            inputMode="numeric"
                            autoComplete="off"
                          />
                          <button
                            type="button"
                            className="plus"
                            onClick={() => setQuantity(quantity + 1)}
                          >
                            +
                          </button>
                        </div>
                        <button type="submit" className="single-add-to-cart-button button alt">
                          Add to cart
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="clearfix"></div>
        </div>
      </div>
    </div>
  );
};
