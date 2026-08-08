import React from 'react';

const BookingBar = ({ bookingData, setBookingData, onCheckAvailability }) => {
  const today = new Date().toISOString().split('T')[0];

  const handleDateChange = (field, val) => {
    const newData = { ...bookingData, [field]: val };
    
    // Sync check-out if check-in changes to a later date
    if (field === 'checkin') {
      const checkinDate = new Date(val);
      const checkoutDate = new Date(bookingData.checkout);
      
      const nextDay = new Date(checkinDate);
      nextDay.setDate(nextDay.getDate() + 1);
      const nextDayStr = nextDay.toISOString().split('T')[0];

      if (!bookingData.checkout || checkoutDate <= checkinDate) {
        newData.checkout = nextDayStr;
      }
    }
    setBookingData(newData);
  };

  const getMinCheckoutDate = () => {
    if (!bookingData.checkin) return today;
    const checkinDate = new Date(bookingData.checkin);
    checkinDate.setDate(checkinDate.getDate() + 1);
    return checkinDate.toISOString().split('T')[0];
  };

  return (
    <div className="booking-bar reveal revealed">
      <div className="booking-bar-inner">
        <div className="booking-field">
          <label htmlFor="checkin">Check In</label>
          <input 
            type="date" 
            id="checkin" 
            min={today}
            value={bookingData.checkin}
            onChange={(e) => handleDateChange('checkin', e.target.value)}
          />
        </div>
        <div className="booking-field">
          <label htmlFor="checkout">Check Out</label>
          <input 
            type="date" 
            id="checkout" 
            min={getMinCheckoutDate()}
            value={bookingData.checkout}
            onChange={(e) => handleDateChange('checkout', e.target.value)}
          />
        </div>
        <div className="booking-field">
          <label htmlFor="guests">Guests</label>
          <select 
            id="guests"
            value={bookingData.guests}
            onChange={(e) => setBookingData({ ...bookingData, guests: e.target.value })}
          >
            <option>1 Adult</option>
            <option>2 Adults</option>
            <option>2 Adults, 1 Child</option>
            <option>2 Adults, 2 Children</option>
            <option>3 Adults</option>
          </select>
        </div>
        <div className="booking-field">
          <label htmlFor="roomtype">Room Type</label>
          <select 
            id="roomtype"
            value={bookingData.roomType}
            onChange={(e) => setBookingData({ ...bookingData, roomType: e.target.value })}
          >
            <option value="deluxe">Deluxe Room</option>
            <option value="executive">Executive Suite</option>
            <option value="penthouse">Royal Penthouse</option>
          </select>
        </div>
        <button 
          className="btn-primary" 
          id="checkAvailability"
          onClick={onCheckAvailability}
        >
          Check Availability
        </button>
      </div>
    </div>
  );
};

export default BookingBar;
