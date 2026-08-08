import React, { useState, useEffect } from 'react';

const Hero = ({ onExploreClick, onBookClick }) => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const imageTransform = `scale(1.05) translateY(${scrollY * 0.3}px)`;

  const handleScrollDown = (e) => {
    e.preventDefault();
    const welcomeSection = document.getElementById('welcome');
    if (welcomeSection) {
      const navHeight = document.getElementById('navbar')?.offsetHeight || 80;
      window.scrollTo({
        top: welcomeSection.offsetTop - navHeight,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="hero loaded" id="hero">
      <div className="hero-bg">
        <img 
          src="/images/hero.jpg" 
          alt="Golden Hotel luxury exterior at twilight" 
          style={{ transform: imageTransform }}
        />
      </div>
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <div className="hero-badge">
          <div className="hero-stars">
            {[...Array(5)].map((_, i) => (
              <svg key={i} viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            ))}
          </div>
          <span>5-Star Luxury</span>
        </div>

        <h1 className="hero-title">
          Welcome to <span className="gold">Golden</span> Hotel
        </h1>

        <p className="hero-description">
          Where timeless elegance meets modern luxury. Discover an extraordinary 
          retreat crafted for the most discerning guests.
        </p>

        <div className="hero-buttons">
          <a 
            href="#rooms" 
            className="btn-primary"
            onClick={(e) => {
              e.preventDefault();
              onExploreClick();
            }}
          >
            Explore Rooms
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
          <a 
            href="#booking" 
            className="btn-outline"
            onClick={(e) => {
              e.preventDefault();
              onBookClick();
            }}
          >
            Book Your Stay
          </a>
        </div>
      </div>

      <a href="#welcome" className="hero-scroll" onClick={handleScrollDown}>
        <span>Scroll Down</span>
        <div className="scroll-line"></div>
      </a>
    </section>
  );
};

export default Hero;
