import React from 'react';

export const About: React.FC = () => {
  return (
    <div id="site-main" className="site-main">
      <div id="main-content" className="main-content">
        <div id="primary" className="content-area">
          
          {/* Title Banner */}
          <div className="shop-title-box" style={{ backgroundImage: "url('/media/site-header.jpg')", backgroundSize: 'cover', backgroundPosition: 'center', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <h1 className="title" style={{ color: '#fff', fontSize: '40px', fontWeight: 'bold' }}>About Us</h1>
          </div>

          {/* Intro Section */}
          <div className="section-padding my-5">
            <div className="section-container large container">
              <div className="row align-items-center mb-5">
                <div className="col-lg-6 mb-4">
                  <h2 className="mb-3" style={{ fontSize: '32px', color: '#111' }}>We Craft Elegant Experiences</h2>
                  <p className="mb-3" style={{ fontSize: '16px', color: '#666', lineHeight: '1.7' }}>
                    Founded in 2023, Mojuri is dedicated to crafting beautiful, high-quality, ethically-sourced fine jewelry. We believe that luxury should be accessible, transparent, and sustainable.
                  </p>
                  <p style={{ fontSize: '16px', color: '#666', lineHeight: '1.7' }}>
                    Every single piece is designed in our studios and meticulously hand-finished by master jewelers using recycled metals and conflict-free gemstones. By eliminating traditional retail markups, we deliver exceptional craftsmanship directly to you.
                  </p>
                </div>
                <div className="col-lg-6 mb-4">
                  <img src="/media/banner/intro-1.jpg" alt="About Us" className="img-fluid rounded w-100" />
                </div>
              </div>

              {/* Stats Section */}
              <div className="row text-center mt-5 py-5 border-top border-bottom" style={{ backgroundColor: '#fdfbfa' }}>
                <div className="col-md-4 mb-4">
                  <h3 style={{ fontSize: '36px', color: '#a8863b', fontWeight: 'bold' }}>10k+</h3>
                  <p style={{ fontSize: '15px', color: '#666' }}>Happy Customers</p>
                </div>
                <div className="col-md-4 mb-4">
                  <h3 style={{ fontSize: '36px', color: '#a8863b', fontWeight: 'bold' }}>150+</h3>
                  <p style={{ fontSize: '15px', color: '#666' }}>Unique Designs</p>
                </div>
                <div className="col-md-4 mb-4">
                  <h3 style={{ fontSize: '36px', color: '#a8863b', fontWeight: 'bold' }}>100%</h3>
                  <p style={{ fontSize: '15px', color: '#666' }}>Conflict-Free Sourced</p>
                </div>
              </div>

              {/* Our Values */}
              <div className="text-center mt-5 mb-4">
                <h2 style={{ fontSize: '30px' }}>Our Core Values</h2>
              </div>
              <div className="row mt-4">
                <div className="col-md-4 mb-4 text-center">
                  <div className="p-4 border rounded h-100" style={{ backgroundColor: '#fff' }}>
                    <i className="fa fa-diamond text-warning mb-3" style={{ fontSize: '32px' }}></i>
                    <h4>Premium Craftsmanship</h4>
                    <p style={{ fontSize: '14px', color: '#666' }}>We hold our artisans to the highest standards, ensuring every gemstone set and prong polished meets flawless requirements.</p>
                  </div>
                </div>
                <div className="col-md-4 mb-4 text-center">
                  <div className="p-4 border rounded h-100" style={{ backgroundColor: '#fff' }}>
                    <i className="fa fa-leaf text-warning mb-3" style={{ fontSize: '32px' }}></i>
                    <h4>Eco-Sustainability</h4>
                    <p style={{ fontSize: '14px', color: '#666' }}>We source materials responsibly, utilizing recycled precious metals and eco-friendly packaging components.</p>
                  </div>
                </div>
                <div className="col-md-4 mb-4 text-center">
                  <div className="p-4 border rounded h-100" style={{ backgroundColor: '#fff' }}>
                    <i className="fa fa-heart text-warning mb-3" style={{ fontSize: '32px' }}></i>
                    <h4>Ethical Practices</h4>
                    <p style={{ fontSize: '14px', color: '#666' }}>Fair trade, transparent supply chain, and strictly certified materials are our non-negotiable promises.</p>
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
