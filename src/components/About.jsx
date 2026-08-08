import React, { useEffect, useState, useRef } from 'react';

const About = () => {
  const [rooms, setRooms] = useState(0);
  const [rating, setRating] = useState(0);
  const [legacy, setLegacy] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          animateCount(150, setRooms, 2000);
          animateCount(4.9, setRating, 2000, true);
          animateCount(25, setLegacy, 2000);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, [hasAnimated]);

  const animateCount = (target, setter, duration, isFloat = false) => {
    let start = 0;
    const startTime = performance.now();

    const update = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = start + (target - start) * eased;

      if (isFloat) {
        setter(current.toFixed(1));
      } else {
        setter(Math.floor(current));
      }

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    };

    requestAnimationFrame(update);
  };

  return (
    <section className="welcome" id="welcome" ref={sectionRef}>
      <div className="container">
        <div className="welcome-image reveal-left revealed">
          <img src="/images/restaurant.jpg" alt="Golden Hotel fine dining restaurant" />
        </div>
        <div className="welcome-content">
          <span className="section-label reveal revealed">Our Story</span>
          <h2 className="section-title reveal revealed">A Legacy of <br />Timeless Elegance</h2>
          <div className="gold-divider reveal revealed"></div>
          <div className="welcome-text">
            <p className="reveal revealed">
              Since our founding, Golden Hotel has been a beacon of luxury and sophistication.
              Nestled in the heart of the city, our hotel offers an unparalleled experience 
              where every detail is meticulously crafted to exceed your expectations.
            </p>
            <p className="reveal revealed">
              From our award-winning fine dining to our world-class spa, every 
              moment at Golden Hotel is designed to create lasting memories. Our 
              dedicated concierge team ensures that your every wish is fulfilled 
              with warmth and precision.
            </p>
          </div>
          <div className="welcome-stats reveal revealed">
            <div className="stat-item">
              <div className="stat-number">{rooms}+</div>
              <div className="stat-label">Luxury Rooms</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{rating}</div>
              <div className="stat-label">Guest Rating</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{legacy}+</div>
              <div className="stat-label">Years Legacy</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
