import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { API_BASE_URL } from '../config/api';

export const Checkout: React.FC = () => {
  const { cart, cartSubtotal, clearCart, user } = useShop();

  // Form Fields
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    country: 'United States',
    address: '',
    city: '',
    state: '',
    postcode: '',
    phone: '',
    email: user ? user.email : '',
    notes: '',
  });

  const [paymentMethod, setPaymentMethod] = useState('cod'); // cod or bank
  const [orderSuccess, setOrderSuccess] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const shippingCost = cartSubtotal >= 400 ? 0 : 15.0;
  const grandTotal = cartSubtotal + shippingCost;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: `${formData.firstName} ${formData.lastName}`.trim(),
          email: formData.email,
          phone: formData.phone,
          address: `${formData.address}, ${formData.city}, ${formData.state}, ${formData.country}`,
          items: cart.map(item => ({
            productId: item.product.id.toString(),
            name: item.product.name,
            price: item.product.price,
            quantity: item.quantity,
            thumbnail: item.product.image
          })),
          subtotal: cartSubtotal,
          shippingFee: shippingCost,
          total: grandTotal,
          paymentMethod: paymentMethod === 'cod' ? 'Cash on Delivery' : 'Bank Transfer',
          status: 'Pending'
        }),
      });

      const data = await response.json();
      if (response.ok) {
        // Map backend _id to id, and attach mock checkoutData for legacy UI rendering
        setOrderSuccess({
          ...data.order,
          id: data.order._id || data.order.id,
          checkoutData: { paymentMethod }
        });
        clearCart(); // clear cart on success
      } else {
        setError(data.message || 'Failed to place order');
      }
    } catch (err) {
      console.error(err);
      setError('Server error, make sure backend is running');
    } finally {
      setLoading(false);
    }
  };

  if (orderSuccess) {
    return (
      <div id="site-main" className="site-main">
        <div className="section-padding my-5">
          <div className="section-container small container" style={{ maxWidth: '700px' }}>
            <div className="text-center p-5 border rounded" style={{ backgroundColor: '#f9f6f0' }}>
              <i className="fa fa-check-circle text-success mb-3" style={{ fontSize: '64px' }}></i>
              <h2 className="mb-2">Thank You!</h2>
              <h4>Your order has been received.</h4>
              <div className="order-details-box border-top border-bottom my-4 py-3 text-left" style={{ fontSize: '15px' }}>
                <p><strong>Order ID:</strong> {orderSuccess.id}</p>
                <p><strong>Date:</strong> {new Date(orderSuccess.createdAt).toLocaleString()}</p>
                <p><strong>Total:</strong> ${orderSuccess.total.toFixed(2)}</p>
                <p><strong>Payment Method:</strong> {orderSuccess.checkoutData.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Direct Bank Transfer'}</p>
              </div>
              <p className="mb-4">We will call you soon to confirm the shipping address.</p>
              <Link to="/shop" className="button btn btn-dark">CONTINUE SHOPPING</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div id="site-main" className="site-main">
      <div id="main-content" className="main-content">
        <div id="primary" className="content-area">
          
          {/* Shop details banner header */}
          <div className="shop-title-box" style={{ backgroundImage: "url('/media/site-header.jpg')", backgroundSize: 'cover', backgroundPosition: 'center', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <h1 className="title" style={{ color: '#fff', fontSize: '40px', fontWeight: 'bold' }}>Checkout</h1>
          </div>

          <div className="section-padding mt-5">
            <div className="section-container large">
              
              {cart.length === 0 ? (
                <div className="text-center my-5 p-5" style={{ backgroundColor: '#f9f6f0', borderRadius: '4px' }}>
                  <h2>No items to checkout</h2>
                  <p>Your cart is empty. Add products to cart first.</p>
                  <Link to="/shop" className="button btn btn-dark mt-3">Go to Shop</Link>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="checkout-form">
                  <div className="row">
                    
                    {/* Billing Details (Left) */}
                    <div className="col-xl-7 col-lg-7 col-md-12 col-12 mb-4">
                      <h3 className="mb-4 pb-2 border-bottom" style={{ fontSize: '22px', fontWeight: 'bold' }}>Billing Details</h3>
                      
                      {error && <div className="alert alert-danger">{error}</div>}

                      <div className="row">
                        <div className="col-md-6 mb-3">
                          <label className="form-label font-weight-bold">First Name *</label>
                          <input
                            type="text"
                            name="firstName"
                            required
                            className="form-control"
                            value={formData.firstName}
                            onChange={handleInputChange}
                            style={{ border: '1px solid #ddd', outline: 'none' }}
                          />
                        </div>
                        <div className="col-md-6 mb-3">
                          <label className="form-label font-weight-bold">Last Name *</label>
                          <input
                            type="text"
                            name="lastName"
                            required
                            className="form-control"
                            value={formData.lastName}
                            onChange={handleInputChange}
                            style={{ border: '1px solid #ddd', outline: 'none' }}
                          />
                        </div>
                      </div>

                      <div className="mb-3">
                        <label className="form-label font-weight-bold">Country *</label>
                        <select
                          name="country"
                          className="form-control"
                          value={formData.country}
                          onChange={handleInputChange}
                          style={{ border: '1px solid #ddd', outline: 'none' }}
                        >
                          <option value="Vietnam">Vietnam</option>
                          <option value="United States">United States</option>
                          <option value="Canada">Canada</option>
                          <option value="United Kingdom">United Kingdom</option>
                        </select>
                      </div>

                      <div className="mb-3">
                        <label className="form-label font-weight-bold">Street Address *</label>
                        <input
                          type="text"
                          name="address"
                          placeholder="House number and street name"
                          required
                          className="form-control"
                          value={formData.address}
                          onChange={handleInputChange}
                          style={{ border: '1px solid #ddd', outline: 'none' }}
                        />
                      </div>

                      <div className="row">
                        <div className="col-md-4 mb-3">
                          <label className="form-label font-weight-bold">Town / City *</label>
                          <input
                            type="text"
                            name="city"
                            required
                            className="form-control"
                            value={formData.city}
                            onChange={handleInputChange}
                            style={{ border: '1px solid #ddd', outline: 'none' }}
                          />
                        </div>
                        <div className="col-md-4 mb-3">
                          <label className="form-label font-weight-bold">State *</label>
                          <input
                            type="text"
                            name="state"
                            required
                            className="form-control"
                            value={formData.state}
                            onChange={handleInputChange}
                            style={{ border: '1px solid #ddd', outline: 'none' }}
                          />
                        </div>
                        <div className="col-md-4 mb-3">
                          <label className="form-label font-weight-bold">Postcode / ZIP *</label>
                          <input
                            type="text"
                            name="postcode"
                            required
                            className="form-control"
                            value={formData.postcode}
                            onChange={handleInputChange}
                            style={{ border: '1px solid #ddd', outline: 'none' }}
                          />
                        </div>
                      </div>

                      <div className="row">
                        <div className="col-md-6 mb-3">
                          <label className="form-label font-weight-bold">Phone *</label>
                          <input
                            type="tel"
                            name="phone"
                            required
                            className="form-control"
                            value={formData.phone}
                            onChange={handleInputChange}
                            style={{ border: '1px solid #ddd', outline: 'none' }}
                          />
                        </div>
                        <div className="col-md-6 mb-3">
                          <label className="form-label font-weight-bold">Email Address *</label>
                          <input
                            type="email"
                            name="email"
                            required
                            className="form-control"
                            value={formData.email}
                            onChange={handleInputChange}
                            style={{ border: '1px solid #ddd', outline: 'none' }}
                          />
                        </div>
                      </div>

                      <div className="mb-3">
                        <label className="form-label font-weight-bold">Order Notes (optional)</label>
                        <textarea
                          name="notes"
                          rows={4}
                          className="form-control"
                          placeholder="Notes about your order, e.g. special notes for delivery."
                          value={formData.notes}
                          onChange={handleInputChange}
                          style={{ border: '1px solid #ddd', outline: 'none' }}
                        ></textarea>
                      </div>
                    </div>

                    {/* Order Details (Right) */}
                    <div className="col-xl-5 col-lg-5 col-md-12 col-12">
                      <div className="order-review-box p-4 border" style={{ backgroundColor: '#fdfbfa' }}>
                        <h3 className="mb-4 pb-2 border-bottom" style={{ fontSize: '20px', fontWeight: 'bold' }}>Your Order</h3>
                        
                        <table className="table checkout-table" style={{ width: '100%' }}>
                          <thead>
                            <tr className="border-bottom" style={{ fontSize: '14px' }}>
                              <th>Product</th>
                              <th className="text-right">Total</th>
                            </tr>
                          </thead>
                          <tbody>
                            {cart.map((item) => (
                              <tr key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`} className="border-bottom align-middle" style={{ height: '50px' }}>
                                <td style={{ fontSize: '14px' }}>
                                  {item.product.name} <strong className="text-muted">x {item.quantity}</strong>
                                  {item.selectedSize && <span className="d-block text-muted" style={{ fontSize: '12px' }}>Size: {item.selectedSize}</span>}
                                </td>
                                <td className="text-right" style={{ fontSize: '15px' }}>
                                  ${(item.product.price * item.quantity).toFixed(2)}
                                </td>
                              </tr>
                            ))}
                            <tr className="border-bottom" style={{ height: '50px' }}>
                              <td><strong>Subtotal</strong></td>
                              <td className="text-right"><strong>${cartSubtotal.toFixed(2)}</strong></td>
                            </tr>
                            <tr className="border-bottom" style={{ height: '50px' }}>
                              <td>Shipping</td>
                              <td className="text-right">
                                {shippingCost === 0 ? 'Free Shipping' : `$${shippingCost.toFixed(2)}`}
                              </td>
                            </tr>
                            <tr className="border-bottom" style={{ height: '60px', color: '#a8863b', fontSize: '17px' }}>
                              <td><strong>Total</strong></td>
                              <td className="text-right"><strong>${grandTotal.toFixed(2)}</strong></td>
                            </tr>
                          </tbody>
                        </table>

                        {/* Payment Methods */}
                        <div className="payment-methods mt-4">
                          <div className="form-check mb-3">
                            <input
                              className="form-check-input"
                              type="radio"
                              name="payment"
                              id="bank"
                              value="bank"
                              checked={paymentMethod === 'bank'}
                              onChange={() => setPaymentMethod('bank')}
                              style={{ accentColor: '#a8863b' }}
                            />
                            <label className="form-check-label font-weight-bold ml-2" htmlFor="bank" style={{ cursor: 'pointer' }}>
                              Direct Bank Transfer
                            </label>
                            {paymentMethod === 'bank' && (
                              <div className="payment-description mt-2 p-2 rounded" style={{ backgroundColor: '#eae5d8', fontSize: '13px' }}>
                                Make your payment directly into our bank account. Please use your Order ID as the payment reference. Your order will not be shipped until the funds have cleared in our account.
                              </div>
                            )}
                          </div>
                          
                          <div className="form-check mb-4">
                            <input
                              className="form-check-input"
                              type="radio"
                              name="payment"
                              id="cod"
                              value="cod"
                              checked={paymentMethod === 'cod'}
                              onChange={() => setPaymentMethod('cod')}
                              style={{ accentColor: '#a8863b' }}
                            />
                            <label className="form-check-label font-weight-bold ml-2" htmlFor="cod" style={{ cursor: 'pointer' }}>
                              Cash on Delivery
                            </label>
                            {paymentMethod === 'cod' && (
                              <div className="payment-description mt-2 p-2 rounded" style={{ backgroundColor: '#eae5d8', fontSize: '13px' }}>
                                Pay with cash upon delivery.
                              </div>
                            )}
                          </div>
                        </div>

                        <button
                          type="submit"
                          disabled={loading}
                          className="button btn btn-dark w-100 py-3 mt-3"
                          style={{ letterSpacing: '1px', fontWeight: 'bold' }}
                        >
                          {loading ? 'PLACING ORDER...' : 'PLACE ORDER'}
                        </button>
                      </div>
                    </div>

                  </div>
                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
