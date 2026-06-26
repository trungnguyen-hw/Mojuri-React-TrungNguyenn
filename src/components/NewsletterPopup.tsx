import React, { useEffect, useState } from 'react';

export const NewsletterPopup: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Check if the user has already dismissed the popup in the current session
    const isDismissed = sessionStorage.getItem('mojuri_newsletter_dismissed');
    if (!isDismissed) {
      // Delay showing the popup slightly for a premium feel
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
    }
    setIsOpen(false);
    sessionStorage.setItem('mojuri_newsletter_dismissed', 'true');
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // Simply close the popup upon submission
    handleClose();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay backdrop */}
      <div
        className="popup-shadow"
        style={{ display: 'block', opacity: 1, visibility: 'visible', zIndex: 999999 }}
        onClick={() => handleClose()}
      ></div>

      {/* Main newsletter popup content */}
      <div
        className="newsletter-popup active"
        style={{ display: 'block', opacity: 1, visibility: 'visible', zIndex: 1000000 }}
      >
        <a href="#" className="newsletter-close" onClick={handleClose}></a>
        <div className="newsletter-container">
          <div className="newsletter-img">
            <img src="/media/banner/newsletter-popup.jpg" alt="Newsletter" />
          </div>
          <div className="newsletter-form">
            <form onSubmit={handleSubscribe}>
              <div className="newsletter-title">
                <div className="title">Get<br /> free shipping</div>
                <div className="sub-title">on your first order. Offer ends soon.</div>
              </div>
              <div className="newsletter-input clearfix">
                <input
                  type="email"
                  name="your-email"
                  size={40}
                  className="form-control"
                  placeholder="Enter Your Email ..."
                  required
                />
                <input type="submit" value="Subscribe" className="form-control" />
              </div>
              <div className="newsletter-no" style={{ cursor: 'pointer' }} onClick={() => handleClose()}>
                no thanks !
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};
