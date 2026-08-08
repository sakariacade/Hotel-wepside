import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BookingBar from './components/BookingBar';
import About from './components/About';
import Rooms from './components/Rooms';
import Amenities from './components/Amenities';
import Gallery from './components/Gallery';
import Lightbox from './components/Lightbox';
import Testimonials from './components/Testimonials';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';

const App = () => {
  const [bookingData, setBookingData] = useState({
    checkin: '',
    checkout: '',
    guests: '2 Adults',
    roomType: 'deluxe'
  });
  const [activeImage, setActiveImage] = useState(null);

  // Smooth scroll helper
  const scrollToSection = (id) => {
    const target = document.getElementById(id);
    if (target) {
      const navHeight = document.getElementById('navbar')?.offsetHeight || 80;
      const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({
        top: targetPos,
        behavior: 'smooth'
      });
    }
  };

  const handleBookRoom = (roomId) => {
    setBookingData((prev) => ({ ...prev, roomType: roomId }));
    scrollToSection('booking');
  };

  const handleExploreRooms = () => {
    scrollToSection('rooms');
  };

  const handleBookYourStay = () => {
    scrollToSection('booking');
  };

  const handleCheckAvailability = () => {
    scrollToSection('booking');
  };

  // Scroll animations observer (IntersectionObserver)
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

    const observerOptions = {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    reveals.forEach(el => observer.observe(el));

    return () => {
      reveals.forEach(el => observer.unobserve(el));
    };
  }, []);

  return (
    <>
      <Navbar onBookNowClick={handleBookYourStay} />
      
      <Hero 
        onExploreClick={handleExploreRooms} 
        onBookClick={handleBookYourStay} 
      />
      
      <BookingBar 
        bookingData={bookingData} 
        setBookingData={setBookingData} 
        onCheckAvailability={handleCheckAvailability}
      />
      
      <About />
      
      <Rooms onBookRoom={handleBookRoom} />
      
      <Amenities />
      
      <Gallery onImageClick={setActiveImage} />
      
      <Testimonials />
      
      <BookingForm 
        bookingData={bookingData} 
        setBookingData={setBookingData} 
      />
      
      <Footer />

      <Lightbox 
        activeImage={activeImage} 
        onClose={() => setActiveImage(null)} 
      />
    </>
  );
};

export default App;
