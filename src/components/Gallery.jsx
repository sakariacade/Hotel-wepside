import React from 'react';

const Gallery = ({ onImageClick }) => {
  const galleryItems = [
    { src: '/images/hero.jpg', alt: 'Golden Hotel exterior' },
    { src: '/images/room-deluxe.jpg', alt: 'Deluxe room interior' },
    { src: '/images/spa.jpg', alt: 'Hotel spa and wellness' },
    { src: '/images/room-executive.jpg', alt: 'Executive suite' },
    { src: '/images/restaurant.jpg', alt: 'Fine dining restaurant' }
  ];

  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <div className="gallery-header">
          <span className="section-label reveal revealed" style={{ justifyContent: 'center' }}>Visual Tour</span>
          <h2 class="section-title reveal revealed">Our Gallery</h2>
          <p class="section-subtitle reveal revealed">
            Explore the beauty and elegance of Golden Hotel through our curated 
            collection of images.
          </p>
        </div>

        <div className="gallery-grid">
          {galleryItems.map((item, idx) => (
            <div 
              key={idx} 
              className={`gallery-item reveal revealed stagger-${idx + 1}`}
              onClick={() => onImageClick(item.src)}
            >
              <img src={item.src} alt={item.alt} />
              <div className="gallery-item-overlay">
                <svg viewBox="0 0 24 24">
                  <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
                  <path d="M12 10h-2v2H8v-2H6V8h2V6h2v2h2v2z"/>
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
