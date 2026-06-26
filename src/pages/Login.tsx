import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { API_BASE_URL } from '../config/api';

export const Login: React.FC = () => {
  const { user, loginUser, logoutUser } = useShop();
  const navigate = useNavigate();

  // Login Form
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Register Form
  const [registerName, setRegisterName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [registerError, setRegisterError] = useState('');
  const [registerSuccess, setRegisterSuccess] = useState('');

  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = await response.json();
      if (response.ok) {
        // Save token & user to localStorage
        localStorage.setItem('mojuri_token', data.token);
        
        // Pass email, id and role to context
        loginUser(data.user.email, data.user.id, data.user.role);
        
        if (data.user.role === 'admin') {
          navigate('/admin/dashboard');
        } else {
          navigate('/');
        }
      } else {
        setLoginError(data.message || 'Đăng nhập thất bại');
      }
    } catch (err) {
      console.error(err);
      setLoginError('Lỗi máy chủ. Vui lòng đảm bảo backend đang chạy.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegisterError('');
    setRegisterSuccess('');
    setLoading(true);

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
        setRegisterSuccess('Đăng ký thành công! Bạn có thể đăng nhập ngay.');
        setRegisterName('');
        setRegisterEmail('');
        setRegisterPassword('');
      } else {
        setRegisterError(data.message || 'Đăng ký tài khoản thất bại');
      }
    } catch (err) {
      console.error(err);
      setRegisterError('Lỗi máy chủ. Vui lòng đảm bảo backend đang chạy.');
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
            <h1 className="title" style={{ color: '#fff', fontSize: '40px', fontWeight: 'bold' }}>My Account</h1>
          </div>

          <div className="section-padding mt-5 mb-5">
            <div className="section-container large container">
              
              {user ? (
                /* User Dashboard */
                <div className="text-center p-5 border rounded mx-auto" style={{ maxWidth: '600px', backgroundColor: '#f9f6f0' }}>
                  <i className="fa fa-user-circle text-dark mb-3" style={{ fontSize: '72px' }}></i>
                  <h2 className="mb-2">Hello, {user.email}!</h2>
                  <p className="mb-4">Welcome to your Mojuri account dashboard. Here you can view your cart, wishlist, and manage settings.</p>
                  <div className="d-flex justify-content-center gap-3">
                    <Link to="/shop" className="button btn btn-dark">Shop Now</Link>
                    <button className="button btn btn-outline-dark" onClick={logoutUser}>Log Out</button>
                  </div>
                </div>
              ) : (
                /* Login / Register Split Form */
                <div className="row justify-content-center">
                  
                  {/* Login Form */}
                  <div className="col-lg-5 col-md-6 col-12 mb-5 p-4 border rounded mr-lg-4" style={{ backgroundColor: '#fdfbfa' }}>
                    <h2 className="mb-4 pb-2 border-bottom" style={{ fontSize: '24px', fontWeight: 'bold' }}>Sign In</h2>
                    {loginError && <div className="alert alert-danger">{loginError}</div>}
                    {registerSuccess && <div className="alert alert-success">{registerSuccess}</div>}
                    
                    <form onSubmit={handleLogin}>
                      <div className="mb-3">
                        <label className="form-label font-weight-bold">Email address *</label>
                        <input
                          type="email"
                          required
                          className="form-control"
                          value={loginEmail}
                          onChange={(e) => setLoginEmail(e.target.value)}
                          style={{ border: '1px solid #ddd', outline: 'none' }}
                        />
                      </div>
                      
                      <div className="mb-4">
                        <label className="form-label font-weight-bold">Password *</label>
                        <input
                          type="password"
                          required
                          className="form-control"
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                          style={{ border: '1px solid #ddd', outline: 'none' }}
                        />
                      </div>
                      
                      <div className="d-flex justify-content-between align-items-center mb-4" style={{ fontSize: '14px' }}>
                        <label className="d-flex align-items-center">
                          <input type="checkbox" style={{ accentColor: '#a8863b', marginRight: '6px' }} />
                          Remember me
                        </label>
                        <Link to="/forgot-password" style={{ color: '#a8863b' }}>Lost password?</Link>
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="button btn btn-dark w-100 py-3"
                        style={{ letterSpacing: '1px', fontWeight: 'bold' }}
                      >
                        LOG IN
                      </button>
                    </form>
                  </div>

                  {/* Register Form */}
                  <div className="col-lg-5 col-md-6 col-12 mb-5 p-4 border rounded ml-lg-4" style={{ backgroundColor: '#fdfbfa' }}>
                    <h2 className="mb-4 pb-2 border-bottom" style={{ fontSize: '24px', fontWeight: 'bold' }}>Register</h2>
                    {registerError && <div className="alert alert-danger">{registerError}</div>}
                    
                    <form onSubmit={handleRegister}>
                      <div className="mb-3">
                        <label className="form-label font-weight-bold">Full Name *</label>
                        <input
                          type="text"
                          required
                          className="form-control"
                          value={registerName}
                          onChange={(e) => setRegisterName(e.target.value)}
                          style={{ border: '1px solid #ddd', outline: 'none' }}
                        />
                      </div>

                      <div className="mb-3">
                        <label className="form-label font-weight-bold">Email address *</label>
                        <input
                          type="email"
                          required
                          className="form-control"
                          value={registerEmail}
                          onChange={(e) => setRegisterEmail(e.target.value)}
                          style={{ border: '1px solid #ddd', outline: 'none' }}
                        />
                      </div>

                      <div className="mb-4">
                        <label className="form-label font-weight-bold">Password *</label>
                        <input
                          type="password"
                          required
                          className="form-control"
                          value={registerPassword}
                          onChange={(e) => setRegisterPassword(e.target.value)}
                          style={{ border: '1px solid #ddd', outline: 'none' }}
                        />
                      </div>

                      <p style={{ fontSize: '13px', color: '#666', lineHeight: '1.5' }}>
                        Your personal data will be used to support your experience throughout this website, to manage access to your account, and for other purposes described in our privacy policy.
                      </p>

                      <button
                        type="submit"
                        disabled={loading}
                        className="button btn btn-dark w-100 py-3 mt-3"
                        style={{ letterSpacing: '1px', fontWeight: 'bold' }}
                      >
                        REGISTER
                      </button>
                    </form>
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
