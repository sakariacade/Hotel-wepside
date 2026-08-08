import React, { useState, useEffect } from 'react';

const Navbar = ({ onBookNowClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navLinks = [
    { name: 'Home', href: '#hero', id: 'hero' },
    { name: 'About', href: '#welcome', id: 'welcome' },
    { name: 'Rooms', href: '#rooms', id: 'rooms' },
    { name: 'Amenities', href: '#amenities', id: 'amenities' },
    { name: 'Gallery', href: '#gallery', id: 'gallery' },
    { name: 'Reviews', href: '#testimonials', id: 'testimonials' },
    { name: 'Contact', href: '#booking', id: 'booking' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);

      // Simple active link tracker
      const scrollPos = window.scrollY + 200;
      const sections = navLinks.map(link => document.getElementById(link.id)).filter(Boolean);

      for (const section of sections) {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        if (scrollPos >= top && scrollPos < top + height) {
          setActiveSection(section.id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, href, id) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    document.body.style.overflow = '';
    
    const target = document.getElementById(id);
    if (target) {
      const navHeight = document.getElementById('navbar').offsetHeight;
      const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({
        top: targetPos,
        behavior: 'smooth'
      });
    }
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    document.body.style.overflow = !isMobileMenuOpen ? 'hidden' : '';
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`} id="navbar">
      <div className="container">
        <a href="#hero" className="nav-logo" onClick={(e) => handleLinkClick(e, '#hero', 'hero')}>
          <div className="nav-logo-icon">
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M24 4L4 18V44H18V30H30V44H44V18L24 4Z" stroke="var(--accent-gold)" strokeWidth="2.5" fill="none"/>
              <path d="M24 4L4 18" stroke="var(--accent-gold)" strokeWidth="2.5" strokeLinecap="round"/>
              <path d="M24 4L44 18" stroke="var(--accent-gold)" strokeWidth="2.5" strokeLinecap="round"/>
              <circle cx="24" cy="20" r="4" fill="var(--accent-gold)" opacity="0.6"/>
              <path d="M20 44V30H28V44" stroke="var(--accent-gold)" strokeWidth="2" fill="none"/>
            </svg>
          </div>
          <div class="nav-logo-text">
            <span class="brand-name">Golden Hotel</span>
            <span class="brand-tagline">Luxury Redefined</span>
          </div>
        </a>

        <div className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`} id="navLinks">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={activeSection === link.id ? 'active' : ''}
              onClick={(e) => handleLinkClick(e, link.href, link.id)}
            >
              {link.name}
            </a>
          ))}
        </div>

        <a 
          href="#booking" 
          className="nav-book-btn" 
          onClick={(e) => {
            e.preventDefault();
            onBookNowClick();
          }}
        >
          Book Now
        </a>

        <button 
          className={`nav-toggle ${isMobileMenuOpen ? 'active' : ''}`} 
          id="navToggle" 
          onClick={toggleMobileMenu}
          aria-label="Toggle navigation menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
