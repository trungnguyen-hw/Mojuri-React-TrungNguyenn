import React from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

export const Wishlist: React.FC = () => {
  const { wishlist, toggleWishlist, addToCart } = useShop();

  return (
    <div id="site-main" className="site-main">
      <div id="main-content" className="main-content">
        <div id="primary" className="content-area">
          
          {/* Shop details banner header */}
          <div className="shop-title-box" style={{ backgroundImage: "url('/media/site-header.jpg')", backgroundSize: 'cover', backgroundPosition: 'center', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <h1 className="title" style={{ color: '#fff', fontSize: '40px', fontWeight: 'bold' }}>Wishlist</h1>
          </div>

          <div className="section-padding mt-5">
            <div className="section-container large">
              
              {wishlist.length === 0 ? (
                <div className="text-center my-5 p-5" style={{ backgroundColor: '#f9f6f0', borderRadius: '4px' }}>
                  <h2 className="mb-3">Your Wishlist is Empty</h2>
                  <p className="mb-4" style={{ color: '#666' }}>Add products that you love to your wishlist to view them later.</p>
                  <Link to="/shop" className="button btn btn-dark" style={{ letterSpacing: '1px', fontWeight: 'bold' }}>
                    RETURN TO SHOP
                  </Link>
                </div>
              ) : (
                <div className="shop-wishlist">
                  <div className="table-responsive">
                    <table className="table shop-wishlist-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
                      <thead>
                        <tr className="border-bottom text-muted" style={{ fontSize: '14px', textTransform: 'uppercase', height: '50px' }}>
                          <th style={{ width: '50px' }}></th>
                          <th style={{ width: '100px' }}>Image</th>
                          <th>Product Name</th>
                          <th style={{ width: '150px' }}>Unit Price</th>
                          <th style={{ width: '150px' }}>Stock Status</th>
                          <th style={{ width: '150px' }}></th>
                        </tr>
                      </thead>
                      <tbody>
                        {wishlist.map((product) => (
                          <tr key={product.id} className="border-bottom align-middle" style={{ height: '120px' }}>
                            <td>
                              <a
                                href="#"
                                className="remove text-muted"
                                onClick={(e) => {
                                  e.preventDefault();
                                  toggleWishlist(product);
                                }}
                                style={{ fontSize: '18px' }}
                              >
                                &times;
                              </a>
                            </td>
                            <td>
                              <Link to={`/product/${product.id}`}>
                                <img
                                  width="80"
                                  height="80"
                                  src={product.image}
                                  alt={product.name}
                                  style={{ objectFit: 'contain' }}
                                />
                              </Link>
                            </td>
                            <td>
                              <h5 className="mb-1" style={{ fontSize: '16px', fontWeight: 'bold' }}>
                                <Link to={`/product/${product.id}`} className="text-dark">
                                  {product.name}
                                </Link>
                              </h5>
                              <span className="text-muted" style={{ fontSize: '13px' }}>SKU: {product.sku}</span>
                            </td>
                            <td style={{ fontSize: '16px', color: '#a8863b', fontWeight: 'bold' }}>
                              ${product.price.toFixed(2)}
                            </td>
                            <td>
                              <span className="text-success font-weight-bold" style={{ fontSize: '14px' }}>
                                <i className="fa fa-check mr-1"></i> In Stock
                              </span>
                            </td>
                            <td>
                              <button
                                className="button btn btn-dark btn-sm"
                                onClick={() => addToCart(product, 1)}
                                style={{ padding: '8px 16px', fontSize: '13px', fontWeight: 'bold' }}
                              >
                                ADD TO CART
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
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
