import React, { useState } from 'react';

export const FAQ: React.FC = () => {
  // Accordion open/close state helper
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How long does shipping take?',
      a: 'We ship orders within 1-2 business days. For domestic shipments, delivery typically takes 3-5 business days. International delivery takes 7-14 business days depending on location and local customs clearance.',
    },
    {
      q: 'What materials do you use in your jewelry?',
      a: 'We use premium materials including certified 925 sterling silver, 18k yellow and rose gold plating, vermeil, and conflict-free genuine gemstones and diamonds. Detailed descriptions of materials are listed on each product details page.',
    },
    {
      q: 'Can I track my order?',
      a: 'Yes, once your order ships, we will send you a shipment confirmation email containing your tracking number. You can click on the link provided to follow your package on its journey.',
    },
    {
      q: 'What is your return policy?',
      a: 'We offer a 30-day return policy for all unworn jewelry items in their original packaging. Please contact our support team to initiate a return request and print a prepaid shipping label.',
    },
    {
      q: 'Do you offer warranty or repair services?',
      a: 'Every Mojuri piece is backed by a 1-year product warranty. If your piece experiences any structural damage or plating issues under normal wear conditions, we will repair or replace it free of charge.',
    },
    {
      q: 'How should I clean and care for my jewelry?',
      a: 'Avoid contact with harsh chemicals, perfumes, and lotions. Remove jewelry before swimming or exercising. Clean your pieces gently using a soft microfiber cloth and store them in their protective pouches when not in use.',
    },
  ];

  return (
    <div id="site-main" className="site-main">
      <div id="main-content" className="main-content">
        <div id="primary" className="content-area">
          
          {/* Title Banner */}
          <div className="shop-title-box" style={{ backgroundImage: "url('/media/site-header.jpg')", backgroundSize: 'cover', backgroundPosition: 'center', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <h1 className="title" style={{ color: '#fff', fontSize: '40px', fontWeight: 'bold' }}>FAQ</h1>
          </div>

          <div className="section-padding my-5">
            <div className="section-container container" style={{ maxWidth: '800px' }}>
              <h2 className="text-center mb-5" style={{ fontSize: '30px', fontWeight: 'bold' }}>Frequently Asked Questions</h2>
              
              <div className="accordion-list">
                {faqs.map((faq, idx) => {
                  const isOpen = openIndex === idx;
                  return (
                    <div key={idx} className="faq-item border mb-3 rounded" style={{ backgroundColor: '#fdfbfa' }}>
                      <div
                        className="faq-question p-3 d-flex justify-content-between align-items-center"
                        onClick={() => setOpenIndex(isOpen ? null : idx)}
                        style={{ cursor: 'pointer', fontWeight: 'bold', fontSize: '17px', color: isOpen ? '#a8863b' : '#333' }}
                      >
                        <span>{faq.q}</span>
                        <i className={`fa ${isOpen ? 'fa-minus' : 'fa-plus'}`} style={{ fontSize: '14px' }}></i>
                      </div>
                      
                      {isOpen && (
                        <div className="faq-answer p-3 border-top text-muted" style={{ fontSize: '15px', lineHeight: '1.6', backgroundColor: '#fff' }}>
                          <p className="mb-0">{faq.a}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
