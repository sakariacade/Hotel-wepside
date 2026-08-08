import React, { useState } from 'react';

const BookingForm = ({ bookingData, setBookingData }) => {
  const [formData, setFormData] = useState({
    fname: '',
    lname: '',
    email: '',
    phone: '',
    specialRequests: ''
  });
  const [status, setStatus] = useState('idle'); // idle | loading | success

  const today = new Date().toISOString().split('T')[0];

  const handleInputChange = (field, val) => {
    setFormData({ ...formData, [field]: val });
  };

  const handleDateChange = (field, val) => {
    const newBooking = { ...bookingData, [field]: val };

    if (field === 'checkin') {
      const checkinDate = new Date(val);
      const nextDay = new Date(checkinDate);
      nextDay.setDate(nextDay.getDate() + 1);
      const nextDayStr = nextDay.toISOString().split('T')[0];

      if (!bookingData.checkout || new Date(bookingData.checkout) <= checkinDate) {
        newBooking.checkout = nextDayStr;
      }
    }
    setBookingData(newBooking);
  };

  const getMinCheckoutDate = () => {
    if (!bookingData.checkin) return today;
    const checkinDate = new Date(bookingData.checkin);
    checkinDate.setDate(checkinDate.getDate() + 1);
    return checkinDate.toISOString().split('T')[0];
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('loading');

    // Simulate submission delay
    setTimeout(() => {
      setStatus('success');
      
      // Reset after a while
      setTimeout(() => {
        setStatus('idle');
        setFormData({
          fname: '',
          lname: '',
          email: '',
          phone: '',
          specialRequests: ''
        });
      }, 3000);
    }, 2000);
  };

  return (
    <section className="booking" id="booking">
      <div className="container">
        <div className="booking-info">
          <span className="section-label reveal revealed">Get In Touch</span>
          <h2 class="section-title reveal revealed">Reserve Your <br />Luxurious Escape</h2>
          <div class="gold-divider reveal revealed"></div>
          <p class="reveal revealed" style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
            Whether planning a romantic getaway, a business retreat, or a special 
            celebration, our team is ready to craft the perfect experience for you.
          </p>

          <h3 class="reveal revealed">Contact Information</h3>
          <div className="contact-details reveal revealed">
            <div className="contact-item">
              <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
              <span>123 Luxury Avenue, Downtown, City 10001</span>
            </div>
            <div className="contact-item">
              <svg viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
              <span>+1 (555) 987-6543</span>
            </div>
            <div className="contact-item">
              <svg viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
              <span>reservations@goldenhotel.com</span>
            </div>
            <div className="contact-item">
              <svg viewBox="0 0 24 24"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2 0 .68.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56zm2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2 0-.68.07-1.35.16-2h4.68c.09.65.16 1.32.16 2 0 .68-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z"/></svg>
              <span>www.goldenhotel.com</span>
            </div>
          </div>
        </div>

        <div className="booking-form reveal-right revealed">
          <h3>Make a Reservation</h3>
          <form id="bookingForm" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="fname">First Name</label>
                <input 
                  type="text" 
                  id="fname" 
                  placeholder="John" 
                  required
                  value={formData.fname}
                  onChange={(e) => handleInputChange('fname', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="lname">Last Name</label>
                <input 
                  type="text" 
                  id="lname" 
                  placeholder="Doe" 
                  required
                  value={formData.lname}
                  onChange={(e) => handleInputChange('lname', e.target.value)}
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  placeholder="john@example.com" 
                  required
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input 
                  type="tel" 
                  id="phone" 
                  placeholder="+1 (555) 000-0000"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="bookCheckin">Check In Date</label>
                <input 
                  type="date" 
                  id="bookCheckin" 
                  required
                  min={today}
                  value={bookingData.checkin}
                  onChange={(e) => handleDateChange('checkin', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="bookCheckout">Check Out Date</label>
                <input 
                  type="date" 
                  id="bookCheckout" 
                  required
                  min={getMinCheckoutDate()}
                  value={bookingData.checkout}
                  onChange={(e) => handleDateChange('checkout', e.target.value)}
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="roomSelect">Room Type</label>
              <select 
                id="roomSelect"
                value={bookingData.roomType}
                onChange={(e) => setBookingData({ ...bookingData, roomType: e.target.value })}
              >
                <option value="deluxe">Deluxe Room — $299/night</option>
                <option value="executive">Executive Suite — $599/night</option>
                <option value="penthouse">Royal Penthouse — $1,299/night</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="message">Special Requests</label>
              <textarea 
                id="message" 
                placeholder="Any special requests or celebrations? Let us know..."
                value={formData.specialRequests}
                onChange={(e) => handleInputChange('specialRequests', e.target.value)}
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="btn-primary"
              disabled={status === 'loading'}
              style={{
                pointerEvents: status === 'loading' ? 'none' : 'auto',
                background: status === 'success' ? 'linear-gradient(135deg, #2ecc71, #27ae60)' : ''
              }}
            >
              {status === 'idle' && (
                <>
                  Submit Reservation
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </>
              )}
              {status === 'loading' && (
                <>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ animation: 'spin 1s linear infinite' }}><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
                  Processing...
                </>
              )}
              {status === 'success' && (
                <>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
                  Reservation Submitted!
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;
