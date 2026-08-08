import React, { useState } from 'react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subStatus, setSubStatus] = useState('idle'); // idle | success

  const handleSubSubmit = (e) => {
    e.preventDefault();
    setSubStatus('success');
    setTimeout(() => {
      setSubStatus('idle');
      setEmail('');
    }, 2500);
  };

  const handleSmoothScroll = (e, targetId) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (target) {
      const navHeight = document.getElementById('navbar')?.offsetHeight || 80;
      window.scrollTo({
        top: target.offsetTop - navHeight,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="brand-name">Golden Hotel</div>
            <div className="brand-tagline">Luxury Redefined</div>
            <p>
              A destination where timeless elegance and modern luxury converge 
              to create unforgettable experiences for our distinguished guests.
            </p>
            <div className="footer-social">
              <a href="#" aria-label="Facebook">
                <svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" aria-label="Instagram">
                <svg viewBox="0 0 24 24"><path d="M16 4H8C5.79 4 4 5.79 4 8v8c0 2.21 1.79 4 4 4h8c2.21 0 4-1.79 4-4V8c0-2.21-1.79-4-4-4zm-4 11c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm3.5-7.5c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z"/></svg>
              </a>
              <a href="#" aria-label="Twitter">
                <svg viewBox="0 0 24 24"><path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/></svg>
              </a>
              <a href="#" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#hero" onClick={(e) => handleSmoothScroll(e, 'hero')}>Home</a></li>
              <li><a href="#welcome" onClick={(e) => handleSmoothScroll(e, 'welcome')}>About Us</a></li>
              <li><a href="#rooms" onClick={(e) => handleSmoothScroll(e, 'rooms')}>Rooms & Suites</a></li>
              <li><a href="#amenities" onClick={(e) => handleSmoothScroll(e, 'amenities')}>Amenities</a></li>
              <li><a href="#gallery" onClick={(e) => handleSmoothScroll(e, 'gallery')}>Gallery</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li><a href="#amenities" onClick={(e) => handleSmoothScroll(e, 'amenities')}>Luxury Spa</a></li>
              <li><a href="#amenities" onClick={(e) => handleSmoothScroll(e, 'amenities')}>Fine Dining</a></li>
              <li><a href="#amenities" onClick={(e) => handleSmoothScroll(e, 'amenities')}>Infinity Pool</a></li>
              <li><a href="#booking" onClick={(e) => handleSmoothScroll(e, 'booking')}>Event Spaces</a></li>
              <li><a href="#booking" onClick={(e) => handleSmoothScroll(e, 'booking')}>Reservations</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Newsletter</h4>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
              Subscribe for exclusive offers and luxury travel inspiration.
            </p>
            <div className="footer-newsletter">
              <form className="newsletter-form" id="newsletterForm" onSubmit={handleSubSubmit}>
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button 
                  type="submit"
                  style={{
                    background: subStatus === 'success' ? '#2ecc71' : ''
                  }}
                >
                  {subStatus === 'success' ? '✓' : 'Join'}
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Golden Hotel. All Rights Reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
