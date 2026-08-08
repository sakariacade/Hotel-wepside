import React from 'react';

const Rooms = ({ onBookRoom }) => {
  const roomData = [
    {
      id: 'deluxe',
      name: 'Deluxe Room',
      image: '/images/room-deluxe.jpg',
      price: '$299',
      badge: 'Popular',
      description: 'A beautifully appointed room with king-size bed, city views, and premium amenities for the perfect stay.',
      features: ['King Bed', '45 m²', 'City View'],
      featuresIcons: [
        <svg viewBox="0 0 24 24"><path d="M19 7h-8v8H3V7H1v10h2v3h2v-3h14v3h2v-3h2V7h-4zm-2 6H7V9h10v4z"/></svg>,
        <svg viewBox="0 0 24 24"><path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z"/></svg>,
        <svg viewBox="0 0 24 24"><path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z"/></svg>
      ]
    },
    {
      id: 'executive',
      name: 'Executive Suite',
      image: '/images/room-executive.jpg',
      price: '$599',
      badge: 'Premium',
      description: 'Spacious open-plan living with panoramic views, separate dining area, and premium entertainment system.',
      features: ['King Bed', '85 m²', 'Panoramic'],
      featuresIcons: [
        <svg viewBox="0 0 24 24"><path d="M19 7h-8v8H3V7H1v10h2v3h2v-3h14v3h2v-3h2V7h-4zm-2 6H7V9h10v4z"/></svg>,
        <svg viewBox="0 0 24 24"><path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z"/></svg>,
        <svg viewBox="0 0 24 24"><path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z"/></svg>
      ]
    },
    {
      id: 'penthouse',
      name: 'Royal Penthouse',
      image: '/images/room-penthouse.jpg',
      price: '$1,299',
      badge: 'Exclusive',
      description: 'The pinnacle of luxury living. Private terrace, grand piano, personal butler service, and breathtaking skyline views.',
      features: ['Emperor Bed', '200 m²', 'Skyline'],
      featuresIcons: [
        <svg viewBox="0 0 24 24"><path d="M19 7h-8v8H3V7H1v10h2v3h2v-3h14v3h2v-3h2V7h-4zm-2 6H7V9h10v4z"/></svg>,
        <svg viewBox="0 0 24 24"><path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z"/></svg>,
        <svg viewBox="0 0 24 24"><path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z"/></svg>
      ]
    }
  ];

  return (
    <section className="rooms" id="rooms">
      <div className="container">
        <div className="rooms-header">
          <span className="section-label reveal revealed" style={{ justifyContent: 'center' }}>Accommodations</span>
          <h2 class="section-title reveal revealed">Rooms & Suites</h2>
          <p class="section-subtitle reveal revealed">
            Each room is a sanctuary of comfort and style, featuring premium 
            furnishings, breathtaking views, and world-class amenities.
          </p>
        </div>

        <div className="rooms-grid">
          {roomData.map((room, idx) => (
            <div key={room.id} className={`room-card reveal revealed stagger-${idx + 1}`}>
              <div className="room-card-image">
                <img src={room.image} alt={room.name} />
                <span className="room-card-badge">{room.badge}</span>
                <div className="room-card-price">
                  <span className="price">{room.price}</span>
                  <span className="per-night"> / night</span>
                </div>
              </div>
              <div className="room-card-content">
                <h3>{room.name}</h3>
                <p>{room.description}</p>
                <div className="room-features">
                  {room.features.map((feat, fIdx) => (
                    <span key={fIdx} className="room-feature">
                      {room.featuresIcons[fIdx]}
                      {feat}
                    </span>
                  ))}
                </div>
                <a 
                  href="#booking" 
                  className="room-card-link"
                  onClick={(e) => {
                    e.preventDefault();
                    onBookRoom(room.id);
                  }}
                >
                  Book Now
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Rooms;
