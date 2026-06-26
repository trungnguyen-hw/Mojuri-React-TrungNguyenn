import React, { useState } from 'react';
import { API_BASE_URL } from '../config/api';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess('');
    setError('');
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/contacts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (response.ok) {
        setSuccess('Cảm ơn bạn đã gửi liên hệ! Chúng tôi sẽ phản hồi lại bạn sớm nhất.');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setError(data.message || 'Gửi tin nhắn thất bại, vui lòng thử lại.');
      }
    } catch (err) {
      console.error(err);
      setError('Lỗi kết nối máy chủ. Vui lòng đảm bảo backend đang chạy.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="site-main" className="site-main">
      <div id="main-content" className="main-content">
        <div id="primary" className="content-area">
          
          {/* Title Banner */}
          <div className="shop-title-box" style={{ backgroundImage: "url('/media/site-header.jpg')", backgroundSize: 'cover', backgroundPosition: 'center', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <h1 className="title" style={{ color: '#fff', fontSize: '40px', fontWeight: 'bold' }}>Contact Us</h1>
          </div>

          <div className="section-padding my-5">
            <div className="section-container large container">
              <div className="row">
                
                {/* Contact Info (Left) */}
                <div className="col-lg-5 col-md-12 col-12 mb-5">
                  <h2 className="mb-4 pb-2 border-bottom" style={{ fontSize: '24px', fontWeight: 'bold' }}>Find Us Here</h2>
                  
                  <div className="contact-info-item mb-4 d-flex gap-3">
                    <div className="icon" style={{ fontSize: '24px', color: '#a8863b' }}>
                      <i className="fa fa-map-marker"></i>
                    </div>
                    <div>
                      <h4 className="mb-1">Head Office</h4>
                      <p className="text-muted" style={{ fontSize: '15px', lineHeight: '1.6' }}>
                        26 Wyle Cop, Shrewsbury, Shropshire, SY1 1XD, United Kingdom
                      </p>
                    </div>
                  </div>

                  <div className="contact-info-item mb-4 d-flex gap-3">
                    <div className="icon" style={{ fontSize: '24px', color: '#a8863b' }}>
                      <i className="fa fa-phone"></i>
                    </div>
                    <div>
                      <h4 className="mb-1">Phone Number</h4>
                      <p className="text-muted" style={{ fontSize: '15px' }}>
                        +01743 234500 (Customer Service Helpline)
                      </p>
                    </div>
                  </div>

                  <div className="contact-info-item mb-4 d-flex gap-3">
                    <div className="icon" style={{ fontSize: '24px', color: '#a8863b' }}>
                      <i className="fa fa-envelope"></i>
                    </div>
                    <div>
                      <h4 className="mb-1">Email Address</h4>
                      <p className="text-muted" style={{ fontSize: '15px' }}>
                        support@mojuri.com
                      </p>
                    </div>
                  </div>

                  <div className="contact-info-item d-flex gap-3">
                    <div className="icon" style={{ fontSize: '24px', color: '#a8863b' }}>
                      <i className="fa fa-clock-o"></i>
                    </div>
                    <div>
                      <h4 className="mb-1">Business Hours</h4>
                      <p className="text-muted" style={{ fontSize: '15px' }}>
                        Monday - Friday: 9 AM - 6 PM <br />
                        Saturday: 10 AM - 4 PM <br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>
                </div>

                {/* Contact Form (Right) */}
                <div className="col-lg-7 col-md-12 col-12">
                  <div className="p-4 border rounded" style={{ backgroundColor: '#fdfbfa' }}>
                    <h2 className="mb-4 pb-2 border-bottom" style={{ fontSize: '24px', fontWeight: 'bold' }}>Get in Touch</h2>
                    {success && <div className="alert alert-success">{success}</div>}
                    {error && <div className="alert alert-danger">{error}</div>}
                    
                    <form onSubmit={handleSubmit}>
                      <div className="row">
                        <div className="col-md-6 mb-3">
                          <label className="form-label font-weight-bold">Your Name *</label>
                          <input
                            type="text"
                            name="name"
                            required
                            className="form-control"
                            value={formData.name}
                            onChange={handleInputChange}
                            style={{ border: '1px solid #ddd', outline: 'none' }}
                          />
                        </div>
                        <div className="col-md-6 mb-3">
                          <label className="form-label font-weight-bold">Your Email *</label>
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
                        <label className="form-label font-weight-bold">Subject *</label>
                        <input
                          type="text"
                          name="subject"
                          required
                          className="form-control"
                          value={formData.subject}
                          onChange={handleInputChange}
                          style={{ border: '1px solid #ddd', outline: 'none' }}
                        />
                      </div>

                      <div className="mb-4">
                        <label className="form-label font-weight-bold">Your Message *</label>
                        <textarea
                          name="message"
                          rows={6}
                          required
                          className="form-control"
                          placeholder="Please write your detailed query..."
                          value={formData.message}
                          onChange={handleInputChange}
                          style={{ border: '1px solid #ddd', outline: 'none' }}
                        ></textarea>
                      </div>

                      <button 
                        type="submit" 
                        disabled={loading}
                        className="button btn btn-dark py-3 px-5" 
                        style={{ letterSpacing: '1px', fontWeight: 'bold' }}
                      >
                        {loading ? 'SENDING...' : 'SEND MESSAGE'}
                      </button>
                    </form>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
