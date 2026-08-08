import React, { useEffect } from 'react';

const Lightbox = ({ activeImage, onClose }) => {
  useEffect(() => {
    if (!activeImage) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeImage, onClose]);

  if (!activeImage) return null;

  return (
    <div className="lightbox active" id="lightbox" onClick={onClose}>
      <div className="lightbox-close" id="lightboxClose" onClick={onClose}>
        <svg viewBox="0 0 24 24">
          <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
        </svg>
      </div>
      <img 
        src={activeImage} 
        alt="Gallery Zoom" 
        id="lightboxImg" 
        onClick={(e) => e.stopPropagation()} 
      />
    </div>
  );
};

export default Lightbox;
