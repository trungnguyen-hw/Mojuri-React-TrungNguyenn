import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess('Password reset link has been sent to your email address.');
    setEmail('');
  };

  return (
    <div id="site-main" className="site-main">
      <div id="main-content" className="main-content">
        <div id="primary" className="content-area">
          <div className="shop-title-box" style={{ backgroundImage: "url('/media/site-header.jpg')", backgroundSize: 'cover', backgroundPosition: 'center', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <h1 className="title" style={{ color: '#fff', fontSize: '32px', fontWeight: 'bold' }}>Lost Password</h1>
          </div>
          
          <div className="section-padding my-5">
            <div className="section-container container" style={{ maxWidth: '500px' }}>
              <div className="p-4 border rounded" style={{ backgroundColor: '#fdfbfa' }}>
                <p style={{ fontSize: '15px', color: '#666', lineHeight: '1.5' }} className="mb-4">
                  Lost your password? Please enter your username or email address. You will receive a link to create a new password via email.
                </p>
                {success && <div className="alert alert-success">{success}</div>}
                
                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label className="form-label font-weight-bold">Username or Email *</label>
                    <input
                      type="text"
                      required
                      className="form-control"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      style={{ border: '1px solid #ddd', outline: 'none' }}
                    />
                  </div>
                  
                  <button type="submit" className="button btn btn-dark w-100 py-3" style={{ letterSpacing: '1px', fontWeight: 'bold' }}>
                    RESET PASSWORD
                  </button>
                </form>
                
                <div className="text-center mt-3" style={{ fontSize: '14px' }}>
                  <Link to="/login" style={{ color: '#a8863b' }}>Back to Login</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
