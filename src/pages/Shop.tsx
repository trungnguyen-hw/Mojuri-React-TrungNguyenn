import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';

export const Shop: React.FC = () => {
  const { products, loadingProducts, productsError, fetchProducts } = useShop();
  const [searchParams, setSearchParams] = useSearchParams();
  
  // Get active filters from URL search params
  const categoryParam = searchParams.get('category') || 'All';
  const searchParam = searchParams.get('search') || '';
  const sortParam = searchParams.get('sort') || 'default';
  
  // Local state for price range
  const [priceRange, setPriceRange] = useState(2000);
  
  // Local state for pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Categories list
  const categoriesList = ['All', 'Earrings', 'Bracelets', 'Necklaces', 'Rings', 'Charms'];

  // Handle filters update
  const handleCategorySelect = (category: string) => {
    setSearchParams((prev) => {
      if (category === 'All') {
        prev.delete('category');
      } else {
        prev.set('category', category);
      }
      return prev;
    });
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setSearchParams((prev) => {
      if (value === 'default') {
        prev.delete('sort');
      } else {
        prev.set('sort', value);
      }
      return prev;
    });
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPriceRange(parseFloat(e.target.value));
  };

  // Run fetch whenever params change
  useEffect(() => {
    fetchProducts({
      category: categoryParam !== 'All' ? categoryParam : undefined,
      search: searchParam || undefined,
      sort: sortParam !== 'default' ? sortParam : undefined,
    });
  }, [categoryParam, searchParam, sortParam]);

  // Reset page to 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [categoryParam, searchParam, sortParam, priceRange]);

  // Apply client-side price filtering
  const filteredProducts = products.filter(p => p.price <= priceRange);
  
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div id="site-main" className="site-main">
      <div id="main-content" className="main-content">
        <div id="primary" className="content-area">
          {/* Shop details banner header */}
          <div className="shop-title-box" style={{ backgroundImage: "url('/media/site-header.jpg')", backgroundSize: 'cover', backgroundPosition: 'center', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <h1 className="title" style={{ color: '#fff', fontSize: '40px', fontWeight: 'bold' }}>Shop Products</h1>
          </div>
          
          <div className="section-padding mt-5">
            <div className="section-container large">
              <div className="row">
                
                {/* Left Sidebar Filters */}
                <div className="col-xl-3 col-lg-3 col-md-12 col-12 sidebar">
                  
                  {/* Category Filter */}
                  <div className="block block-product-cats mb-4">
                    <h3 className="widget-title" style={{ fontSize: '20px', borderBottom: '1px solid #ddd', paddingBottom: '10px' }}>Product Categories</h3>
                    <ul className="list-unstyled mt-3">
                      {categoriesList.map((cat) => (
                        <li key={cat} className="mb-2" style={{ fontSize: '16px' }}>
                          <a
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              handleCategorySelect(cat);
                            }}
                            style={{
                              color: categoryParam === cat ? '#a8863b' : '#333',
                              fontWeight: categoryParam === cat ? 'bold' : 'normal',
                              display: 'flex',
                              justifyContent: 'space-between'
                            }}
                          >
                            <span>{cat}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Price Filter */}
                  <div className="block block-price-filter mb-4">
                    <h3 className="widget-title" style={{ fontSize: '20px', borderBottom: '1px solid #ddd', paddingBottom: '10px' }}>Filter by Price</h3>
                    <div className="price-slider-wrapper mt-3">
                      <input
                        type="range"
                        className="form-range"
                        min="0"
                        max="2000"
                        step="10"
                        value={priceRange}
                        onChange={handlePriceChange}
                        style={{ width: '100%', accentColor: '#a8863b' }}
                      />
                      <div className="d-flex justify-content-between mt-2" style={{ fontSize: '15px' }}>
                        <span>Min: $0</span>
                        <span>Max Price: <strong>${priceRange}</strong></span>
                      </div>
                    </div>
                  </div>

                  {/* Active Filter summary */}
                  {(categoryParam !== 'All' || searchParam) && (
                    <div className="block block-active-filters mb-4 p-3" style={{ backgroundColor: '#f9f6f0', borderRadius: '4px' }}>
                      <h4 style={{ fontSize: '16px', fontWeight: 'bold' }}>Active Filters</h4>
                      <div className="d-flex flex-wrap gap-2 mt-2">
                        {categoryParam !== 'All' && (
                          <span className="badge" style={{ backgroundColor: '#a8863b', color: '#fff', padding: '6px 12px' }}>
                            Cat: {categoryParam}{' '}
                            <span
                              style={{ cursor: 'pointer', marginLeft: '5px' }}
                              onClick={() => handleCategorySelect('All')}
                            >
                              &times;
                            </span>
                          </span>
                        )}
                        {searchParam && (
                          <span className="badge" style={{ backgroundColor: '#a8863b', color: '#fff', padding: '6px 12px' }}>
                            Search: {searchParam}{' '}
                            <span
                              style={{ cursor: 'pointer', marginLeft: '5px' }}
                              onClick={() => setSearchParams((prev) => { prev.delete('search'); return prev; })}
                            >
                              &times;
                            </span>
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                </div>

                {/* Right Products Content */}
                <div className="col-xl-9 col-lg-9 col-md-12 col-12 main-content">
                  
                  {/* Controls Toolbar */}
                  <div className="shop-toolbar d-flex justify-content-between align-items-center mb-4 pb-3 border-bottom">
                    <div className="results-count" style={{ fontSize: '15px' }}>
                      Showing {filteredProducts.length} of {products.length} products
                    </div>
                    
                    <div className="sorting-select d-flex align-items-center gap-2">
                      <span style={{ fontSize: '15px', whiteSpace: 'nowrap' }}>Sort By:</span>
                      <select
                        className="form-select form-select-sm"
                        value={sortParam}
                        onChange={handleSortChange}
                        style={{ border: '1px solid #ddd', padding: '5px 10px', fontSize: '14px', outline: 'none' }}
                      >
                        <option value="default">Default sorting</option>
                        <option value="rating">Sort by popularity</option>
                        <option value="price-asc">Sort by price: low to high</option>
                        <option value="price-desc">Sort by price: high to low</option>
                        <option value="name-asc">Sort by name: A to Z</option>
                        <option value="name-desc">Sort by name: Z to A</option>
                      </select>
                    </div>
                  </div>

                  {/* Error/Loading State */}
                  {productsError ? (
                    <div className="text-center my-5 p-5" style={{ backgroundColor: '#fff3f3', border: '1px solid #ecc', borderRadius: '4px', color: '#a00' }}>
                      <h3>Không tải được sản phẩm từ backend production.</h3>
                      <p>{productsError}</p>
                    </div>
                  ) : loadingProducts ? (
                    <div className="text-center my-5 p-5">
                      <div className="spinner-border text-warning" role="status">
                        <span className="visually-hidden">Loading products...</span>
                      </div>
                    </div>
                  ) : filteredProducts.length === 0 ? (
                    <div className="text-center my-5 p-5" style={{ backgroundColor: '#f9f6f0', borderRadius: '4px' }}>
                      <h3>No Products Found</h3>
                      <p>Try adjusting your search query, price range, or category filter.</p>
                      <button
                        className="button btn btn-sm btn-dark mt-2"
                        onClick={() => {
                          setSearchParams({});
                          setPriceRange(2000);
                        }}
                      >
                        Reset All Filters
                      </button>
                    </div>
                  ) : (
                    /* Products Grid */
                    <>
                      <div className="products-list grid">
                        <div className="row">
                          {paginatedProducts.map((product) => (
                            <div key={product.id} className="col-xl-4 col-lg-4 col-md-4 col-sm-6 col-6 item-product mb-4">
                              <ProductCard product={product} />
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      {/* Pagination UI */}
                      {totalPages > 1 && (
                        <nav className="pagination-wrapper mt-5" aria-label="Products navigation">
                          <ul className="pagination justify-content-center" style={{ gap: '5px' }}>
                            <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                              <button
                                className="page-link"
                                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                style={{ border: '1px solid #ddd', color: '#000', borderRadius: '4px', backgroundColor: '#fff' }}
                              >
                                &laquo;
                              </button>
                            </li>
                            {Array.from({ length: totalPages }, (_, index) => (
                              <li key={index + 1} className={`page-item ${currentPage === index + 1 ? 'active' : ''}`}>
                                <button
                                  className="page-link"
                                  onClick={() => setCurrentPage(index + 1)}
                                  style={{
                                    border: '1px solid #ddd',
                                    backgroundColor: currentPage === index + 1 ? '#a8863b' : '#fff',
                                    color: currentPage === index + 1 ? '#fff' : '#000',
                                    borderColor: currentPage === index + 1 ? '#a8863b' : '#ddd',
                                    borderRadius: '4px',
                                    fontWeight: 'bold'
                                  }}
                                >
                                  {index + 1}
                                </button>
                              </li>
                            ))}
                            <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                              <button
                                className="page-link"
                                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                style={{ border: '1px solid #ddd', color: '#000', borderRadius: '4px', backgroundColor: '#fff' }}
                              >
                                &raquo;
                              </button>
                            </li>
                          </ul>
                        </nav>
                      )}
                    </>
                  )}

                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
