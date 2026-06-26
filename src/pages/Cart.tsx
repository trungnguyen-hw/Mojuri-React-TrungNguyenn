import React from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

export const Cart: React.FC = () => {
  const { cart, removeFromCart, updateCartQty, cartSubtotal } = useShop();

  const shippingCost = cartSubtotal >= 400 ? 0 : 15.0;
  const grandTotal = cartSubtotal + shippingCost;

  return (
    <div id="site-main" className="site-main">
      <div id="main-content" className="main-content">
        <div id="primary" className="content-area">
          
          {/* Shop details banner header */}
          <div className="shop-title-box" style={{ backgroundImage: "url('/media/site-header.jpg')", backgroundSize: 'cover', backgroundPosition: 'center', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <h1 className="title" style={{ color: '#fff', fontSize: '40px', fontWeight: 'bold' }}>Shopping Cart</h1>
          </div>

          <div className="section-padding mt-5">
            <div className="section-container large">
              
              {cart.length === 0 ? (
                <div className="text-center my-5 p-5" style={{ backgroundColor: '#f9f6f0', borderRadius: '4px' }}>
                  <h2 className="mb-3">Your Cart is Currently Empty</h2>
                  <p className="mb-4" style={{ color: '#666' }}>Before you proceed to checkout, you must add some products to your shopping cart.</p>
                  <Link to="/shop" className="button btn btn-dark" style={{ letterSpacing: '1px', fontWeight: 'bold' }}>
                    RETURN TO SHOP
                  </Link>
                </div>
              ) : (
                <div className="shop-cart">
                  <div className="row">
                    
                    {/* Cart Items Table */}
                    <div className="col-xl-8 col-lg-8 col-md-12 col-12 mb-4">
                      <div className="table-responsive">
                        <table className="table shop-cart-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
                          <thead>
                            <tr className="border-bottom text-muted" style={{ fontSize: '14px', textTransform: 'uppercase', height: '50px' }}>
                              <th style={{ width: '50px' }}></th>
                              <th style={{ width: '100px' }}>Image</th>
                              <th>Product</th>
                              <th style={{ width: '120px' }}>Price</th>
                              <th style={{ width: '150px' }}>Quantity</th>
                              <th style={{ width: '120px' }}>Subtotal</th>
                            </tr>
                          </thead>
                          <tbody>
                            {cart.map((item) => {
                              const uniqueKey = `${item.product.id}-${item.selectedSize || ''}-${item.selectedColor || ''}`;
                              return (
                                <tr key={uniqueKey} className="border-bottom align-middle" style={{ height: '120px' }}>
                                  <td>
                                    <a
                                      href="#"
                                      className="remove text-muted"
                                      onClick={(e) => {
                                        e.preventDefault();
                                        removeFromCart(item.product.id);
                                      }}
                                      style={{ fontSize: '18px' }}
                                    >
                                      &times;
                                    </a>
                                  </td>
                                  <td>
                                    <Link to={`/product/${item.product.id}`}>
                                      <img
                                        width="80"
                                        height="80"
                                        src={item.product.image}
                                        alt={item.product.name}
                                        style={{ objectFit: 'contain' }}
                                      />
                                    </Link>
                                  </td>
                                  <td>
                                    <h5 className="mb-1" style={{ fontSize: '16px', fontWeight: 'bold' }}>
                                      <Link to={`/product/${item.product.id}`} className="text-dark">
                                        {item.product.name}
                                      </Link>
                                    </h5>
                                    {item.selectedSize && (
                                      <span className="text-muted mr-3" style={{ fontSize: '13px' }}>
                                        Size: <strong>{item.selectedSize}</strong>
                                      </span>
                                    )}
                                    {item.selectedColor && (
                                      <span className="text-muted" style={{ fontSize: '13px', marginLeft: '10px' }}>
                                        Color:{' '}
                                        <span
                                          style={{
                                            display: 'inline-block',
                                            width: '12px',
                                            height: '12px',
                                            borderRadius: '50%',
                                            backgroundColor: item.selectedColor,
                                            verticalAlign: 'middle',
                                            marginLeft: '4px',
                                          }}
                                        ></span>
                                      </span>
                                    )}
                                  </td>
                                  <td style={{ fontSize: '16px' }}>${item.product.price.toFixed(2)}</td>
                                  <td>
                                    <div className="quantity d-inline-flex align-items-center border" style={{ height: '35px' }}>
                                      <button
                                        type="button"
                                        className="minus px-2"
                                        onClick={() => updateCartQty(item.product.id, item.quantity - 1)}
                                        style={{ background: 'none', border: 'none', outline: 'none' }}
                                      >
                                        -
                                      </button>
                                      <span className="px-2" style={{ minWidth: '25px', display: 'inline-block', textAlign: 'center' }}>
                                        {item.quantity}
                                      </span>
                                      <button
                                        type="button"
                                        className="plus px-2"
                                        onClick={() => updateCartQty(item.product.id, item.quantity + 1)}
                                        style={{ background: 'none', border: 'none', outline: 'none' }}
                                      >
                                        +
                                      </button>
                                    </div>
                                  </td>
                                  <td style={{ fontSize: '16px', fontWeight: 'bold', color: '#a8863b' }}>
                                    ${(item.product.price * item.quantity).toFixed(2)}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                      <div className="d-flex justify-content-between mt-4">
                        <Link to="/shop" className="button btn btn-outline-dark" style={{ letterSpacing: '1px', fontWeight: 'bold' }}>
                          CONTINUE SHOPPING
                        </Link>
                      </div>
                    </div>

                    {/* Cart Totals Panel */}
                    <div className="col-xl-4 col-lg-4 col-md-12 col-12">
                      <div className="cart-totals p-4 border" style={{ backgroundColor: '#fdfbfa' }}>
                        <h3 className="pb-3 border-bottom mb-3" style={{ fontSize: '20px', fontWeight: 'bold' }}>Cart Totals</h3>
                        
                        <div className="d-flex justify-content-between mb-3" style={{ fontSize: '16px' }}>
                          <span>Subtotal</span>
                          <strong>${cartSubtotal.toFixed(2)}</strong>
                        </div>
                        
                        <div className="shipping-box border-bottom pb-3 mb-3" style={{ fontSize: '15px' }}>
                          <span className="d-block mb-2 font-weight-bold">Shipping</span>
                          <div className="d-flex justify-content-between mb-1">
                            <span>{shippingCost === 0 ? 'Free Shipping' : 'Flat Rate Shipping'}</span>
                            <span>${shippingCost.toFixed(2)}</span>
                          </div>
                          {shippingCost > 0 && (
                            <small className="text-muted d-block">
                              Add <strong>${(400 - cartSubtotal).toFixed(2)}</strong> more to unlock Free Shipping!
                            </small>
                          )}
                        </div>

                        <div className="d-flex justify-content-between mb-4" style={{ fontSize: '18px', fontWeight: 'bold', color: '#a8863b' }}>
                          <span>Total</span>
                          <span>${grandTotal.toFixed(2)}</span>
                        </div>

                        <Link
                          to="/checkout"
                          className="button btn btn-dark w-100 py-3"
                          style={{ letterSpacing: '1.5px', fontWeight: 'bold', display: 'block', textAlign: 'center' }}
                        >
                          PROCEED TO CHECKOUT
                        </Link>
                      </div>
                    </div>

                  </div>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
