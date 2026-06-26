import React from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import type { Product } from '../context/ShopContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist, setQuickViewProduct } = useShop();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product, 1);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleWishlist(product);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    setQuickViewProduct(product);
  };

  // Calculate discount percent
  const discountPercent = product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="products-entry clearfix product-wapper">
      <div className="products-thumb">
        <div className="product-lable">
          {discountPercent > 0 && <div className="onsale">-{discountPercent}%</div>}
          {product.hot && <div className="hot">Hot</div>}
        </div>
        <div className="product-thumb-hover border">
          <Link to={`/product/${product.id}`}>
            <img
              width="600"
              height="600"
              src={product.image}
              className="post-image"
              alt={product.name}
            />
            <img
              width="600"
              height="600"
              src={product.hoverImage || product.image}
              className="hover-image back"
              alt={product.name}
            />
          </Link>
        </div>
        <div className="product-button">
          <div className="btn-add-to-cart" data-title="Add to cart">
            <a
              rel="nofollow"
              href="#"
              className="product-btn button"
              onClick={handleAddToCart}
            >
              Add to cart
            </a>
          </div>
          <div className="btn-wishlist" data-title="Wishlist">
            <button
              className={`product-btn ${isInWishlist(product.id) ? 'active' : ''}`}
              onClick={handleWishlistToggle}
              style={{ color: isInWishlist(product.id) ? '#a8863b' : '' }}
            >
              {isInWishlist(product.id) ? 'In wishlist' : 'Add to wishlist'}
            </button>
          </div>
          <div className="btn-compare" data-title="Compare">
            <button className="product-btn" onClick={(e) => e.preventDefault()}>
              Compare
            </button>
          </div>
          <span className="product-quickview" data-title="Quick View">
            <a href="#" className="quickview quickview-button" onClick={handleQuickView}>
              Quick View <i className="icon-search"></i>
            </a>
          </span>
        </div>
      </div>
      <div className="products-content">
        <div className="contents text-center">
          <div className="rating">
            <div className={`star star-${product.rating}`}></div>
            <span className="count">({product.reviewsCount} reviews)</span>
          </div>
          <h3 className="product-title">
            <Link to={`/product/${product.id}`}>{product.name}</Link>
          </h3>
          <span className="price">
            {product.originalPrice > product.price ? (
              <>
                <del aria-hidden="true">
                  <span>${product.originalPrice.toFixed(2)}</span>
                </del>
                <ins>
                  <span>${product.price.toFixed(2)}</span>
                </ins>
              </>
            ) : (
              <span>${product.price.toFixed(2)}</span>
            )}
          </span>
        </div>
      </div>
    </div>
  );
};
