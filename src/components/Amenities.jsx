import React from 'react';

const Amenities = () => {
  const amenityList = [
    {
      title: 'Luxury Spa',
      description: 'Holistic wellness treatments, thermal pools, and rejuvenating therapies for mind and body.',
      icon: <svg viewBox="0 0 24 24"><path d="M15.49 9.63c-.18-2.79-1.31-5.51-3.43-7.63a12.188 12.188 0 0 0-3.55 7.63c-1.59.63-2.74 2.01-3.01 3.69 2.54-.6 4.98-1.69 7.14-3.22a16.752 16.752 0 0 0 7.19 3.22c-.27-1.68-1.42-3.06-3.01-3.69h-.01l-.32.01zM12 15.45C9.85 12.17 6.18 10 2 10c0 5.32 3.36 9.82 8.03 11.49.63.23 1.29.4 1.97.51.68-.12 1.34-.29 1.97-.51C18.64 19.82 22 15.32 22 10c-4.18 0-7.85 2.17-10 5.45z"/></svg>
    },
    {
      title: 'Infinity Pool',
      description: 'Breathtaking rooftop infinity pool with panoramic city views and poolside cocktail service.',
      icon: <svg viewBox="0 0 24 24"><path d="M22 21c-1.11 0-1.73-.37-2.18-.64-.37-.22-.6-.36-1.15-.36-.56 0-.78.13-1.15.36-.46.27-1.07.64-2.18.64s-1.73-.37-2.18-.64c-.37-.22-.6-.36-1.15-.36-.56 0-.78.13-1.15.36-.46.27-1.08.64-2.19.64-1.11 0-1.73-.37-2.18-.64-.37-.23-.6-.36-1.15-.36s-.78.13-1.15.36c-.46.27-1.08.64-2.19.64v-2c.56 0 .78-.13 1.15-.36.46-.27 1.08-.64 2.19-.64s1.73.37 2.18.64c.37.23.59.36 1.15.36.56 0 .78-.13 1.15-.36.46-.27 1.08-.64 2.19-.64 1.11 0 1.73.37 2.18.64.37.22.6.36 1.15.36s.78-.13 1.15-.36c.45-.27 1.07-.64 2.18-.64s1.73.37 2.18.64c.37.23.59.36 1.15.36v2zM22 16.3c-1.11 0-1.73-.37-2.18-.64-.37-.22-.6-.36-1.15-.36-.56 0-.78.13-1.15.36-.46.27-1.08.64-2.19.64-1.11 0-1.73-.37-2.18-.64-.37-.22-.6-.36-1.15-.36-.56 0-.78.13-1.15.36-.46.27-1.08.64-2.19.64-1.11 0-1.73-.37-2.18-.64-.37-.23-.6-.36-1.15-.36s-.78.13-1.15.36c-.46.27-1.08.64-2.19.64v-2c.56 0 .78-.13 1.15-.36.46-.27 1.08-.64 2.19-.64s1.73.37 2.18.64c.37.23.59.36 1.15.36.56 0 .78-.13 1.15-.36.46-.27 1.08-.64 2.19-.64 1.11 0 1.73.37 2.18.64.37.22.6.36 1.15.36s.78-.13 1.15-.36c.45-.27 1.07-.64 2.18-.64s1.73.37 2.18.64c.37.23.59.36 1.15.36v2zM22 6c0-1.65-1.35-3-3-3s-3 1.35-3 3c0 1.11-.55 2.08-1.36 2.65-.27.19-.36.55-.15.82.19.26.55.36.82.15C16.32 9.11 17.22 7.65 17.22 6c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5-1.35 3-3 3H2v2h15.22c2.76 0 5-2.24 5-5h-.22z"/></svg>
    },
    {
      title: 'Fine Dining',
      description: 'Award-winning cuisine from world-renowned chefs in our signature restaurant and cocktail bar.',
      icon: <svg viewBox="0 0 24 24"><path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z"/></svg>
    },
    {
      title: 'Fitness Center',
      description: 'State-of-the-art gym with personal trainers, yoga classes, and premium workout equipment.',
      icon: <svg viewBox="0 0 24 24"><path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29l-1.43-1.43z"/></svg>
    },
    {
      title: 'Skybar Lounge',
      description: 'Elevated cocktail experience with handcrafted drinks and live entertainment under the stars.',
      icon: <svg viewBox="0 0 24 24"><path d="M21 5V3H3v2l8 9v5H6v2h12v-2h-5v-5l8-9zM7.43 7L5.66 5h12.69l-1.78 2H7.43z"/></svg>
    },
    {
      title: '24/7 Concierge',
      description: 'Dedicated personal concierge service to arrange anything from private tours to luxury transfers.',
      icon: <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
    }
  ];

  return (
    <section className="amenities" id="amenities">
      <div className="container">
        <div className="amenities-header">
          <span className="section-label reveal revealed" style={{ justifyContent: 'center' }}>Experience</span>
          <h2 class="section-title reveal revealed">World-Class Amenities</h2>
          <p class="section-subtitle reveal revealed">
            Indulge in our curated collection of experiences, from rejuvenating 
            spa treatments to exquisite culinary journeys.
          </p>
        </div>

        <div className="amenities-grid">
          {amenityList.map((amenity, idx) => (
            <div key={amenity.title} className={`amenity-card reveal revealed stagger-${idx + 1}`}>
              <div className="amenity-icon">
                {amenity.icon}
              </div>
              <h3>{amenity.title}</h3>
              <p>{amenity.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Amenities;
