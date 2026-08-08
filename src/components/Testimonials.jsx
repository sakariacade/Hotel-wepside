import React, { useState, useEffect, useRef } from 'react';

const Testimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const testimonials = [
    {
      avatar: 'JW',
      name: 'James Wilson',
      location: 'New York, USA',
      text: '"An absolutely extraordinary experience. From the moment we arrived, every detail was perfect. The Royal Penthouse exceeded all expectations — truly the finest hotel we\'ve ever stayed in."'
    },
    {
      avatar: 'SM',
      name: 'Sofia Martinez',
      location: 'Barcelona, Spain',
      text: '"The spa experience was divine, and the fine dining restaurant served the most exquisite meal we\'ve ever had. The staff made us feel like royalty throughout our entire stay."'
    },
    {
      avatar: 'AK',
      name: 'Ahmed & Khadija',
      location: 'Dubai, UAE',
      text: '"We celebrated our anniversary here and it was nothing short of magical. The attention to detail, the stunning views from our suite, and the impeccable service — absolutely world-class."'
    },
    {
      avatar: 'LT',
      name: 'Laura Thompson',
      location: 'London, UK',
      text: '"Business travel has never felt this luxurious. The Executive Suite was a perfect blend of workspace and comfort. The concierge arranged everything flawlessly. I\'ll be returning."'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 5000);

    return () => clearInterval(timer);
  }, [currentSlide]);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const handleDotClick = (idx) => {
    setCurrentSlide(idx);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.changedTouches[0].screenX;
  };

  const handleTouchEnd = (e) => {
    touchEndX.current = e.changedTouches[0].screenX;
    const diff = touchStartX.current - touchEndX.current;

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <div className="testimonials-header">
          <span className="section-label reveal revealed" style={{ justifyContent: 'center' }}>Guest Reviews</span>
          <h2 class="section-title reveal revealed">What Our Guests Say</h2>
          <p class="section-subtitle reveal revealed">
            Discover why discerning travelers from around the world choose 
            Golden Hotel for their most memorable stays.
          </p>
        </div>

        <div className="testimonials-slider reveal revealed" id="testimonialsSlider">
          <div 
            className="testimonials-track" 
            id="testimonialsTrack"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {testimonials.map((item, idx) => (
              <div key={idx} className="testimonial-card">
                <div className="testimonial-stars">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                  ))}
                </div>
                <p className="testimonial-text">{item.text}</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{item.avatar}</div>
                  <div className="testimonial-info">
                    <h4>{item.name}</h4>
                    <span>{item.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="testimonials-controls">
          <button id="prevTestimonial" aria-label="Previous testimonial" onClick={handlePrev}>
            <svg viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg>
          </button>
          <button id="nextTestimonial" aria-label="Next testimonial" onClick={handleNext}>
            <svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
          </button>
        </div>

        <div className="testimonials-dots" id="testimonialsDots">
          {testimonials.map((_, idx) => (
            <span 
              key={idx}
              className={`dot ${currentSlide === idx ? 'active' : ''}`} 
              data-index={idx}
              onClick={() => handleDotClick(idx)}
            ></span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
