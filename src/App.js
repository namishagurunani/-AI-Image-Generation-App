import React, { useState } from 'react';
import './App.css';

function App() {
  const [bookingData, setBookingData] = useState({
    pickup: '',
    dropoff: '',
    date: '',
    time: '',
    passengers: '1',
    vehicleType: 'economy'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookingData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleWhatsAppBooking = (e) => {
    e.preventDefault();
    
    const message = `🚖 *New Taxi Booking Request*\n\n` +
      `📍 Pickup: ${bookingData.pickup}\n` +
      `📍 Drop-off: ${bookingData.dropoff}\n` +
      `📅 Date: ${bookingData.date}\n` +
      `🕐 Time: ${bookingData.time}\n` +
      `👥 Passengers: ${bookingData.passengers}\n` +
      `🚗 Vehicle Type: ${bookingData.vehicleType.toUpperCase()}\n\n` +
      `Please confirm availability and pricing.`;
    
    const phoneNumber = '1234567890'; // Replace with actual WhatsApp business number
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleWhatsAppContact = () => {
    const phoneNumber = '1234567890'; // Replace with actual WhatsApp business number
    const message = 'Hi! I would like to inquire about your taxi services.';
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="App">
      {/* Navigation */}
      <nav className="navbar">
        <div className="container">
          <div className="navbar-brand">
            <h1>🚖 QuickRide Taxi</h1>
          </div>
          <div className="navbar-menu">
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#booking">Book Now</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="hero-overlay">
          <div className="container hero-content">
            <h1 className="hero-title">Your Reliable Ride, Anytime, Anywhere</h1>
            <p className="hero-subtitle">Professional taxi service at your fingertips. Book your ride in seconds!</p>
            <div className="hero-buttons">
              <a href="#booking" className="btn btn-primary">Book a Ride</a>
              <button onClick={handleWhatsAppContact} className="btn btn-secondary">
                Contact on WhatsApp
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Why Choose Us?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🕐</div>
              <h3>24/7 Service</h3>
              <p>Available round the clock for your convenience</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">👨‍✈️</div>
              <h3>Professional Drivers</h3>
              <p>Experienced and courteous drivers</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Affordable Rates</h3>
              <p>Competitive pricing with no hidden charges</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🛡️</div>
              <h3>Safe & Secure</h3>
              <p>Your safety is our top priority</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services-section">
        <div className="container">
          <h2 className="section-title">Our Fleet</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-image">🚗</div>
              <h3>Economy</h3>
              <p>Perfect for daily commutes</p>
              <ul className="service-features">
                <li>4 Passengers</li>
                <li>AC Available</li>
                <li>Budget Friendly</li>
              </ul>
              <button onClick={handleWhatsAppContact} className="btn btn-outline">Book Now</button>
            </div>
            <div className="service-card featured">
              <div className="badge">Popular</div>
              <div className="service-image">🚙</div>
              <h3>Premium</h3>
              <p>Comfort meets style</p>
              <ul className="service-features">
                <li>4 Passengers</li>
                <li>Luxury Interior</li>
                <li>Premium Service</li>
              </ul>
              <button onClick={handleWhatsAppContact} className="btn btn-outline">Book Now</button>
            </div>
            <div className="service-card">
              <div className="service-image">🚐</div>
              <h3>SUV</h3>
              <p>Spacious for groups</p>
              <ul className="service-features">
                <li>6-7 Passengers</li>
                <li>Extra Luggage Space</li>
                <li>Family Friendly</li>
              </ul>
              <button onClick={handleWhatsAppContact} className="btn btn-outline">Book Now</button>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="booking" className="booking-section">
        <div className="container">
          <h2 className="section-title">Book Your Ride</h2>
          <div className="booking-card">
            <form onSubmit={handleWhatsAppBooking} className="booking-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="pickup">Pickup Location</label>
                  <input
                    type="text"
                    id="pickup"
                    name="pickup"
                    value={bookingData.pickup}
                    onChange={handleInputChange}
                    placeholder="Enter pickup address"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="dropoff">Drop-off Location</label>
                  <input
                    type="text"
                    id="dropoff"
                    name="dropoff"
                    value={bookingData.dropoff}
                    onChange={handleInputChange}
                    placeholder="Enter destination"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="date">Date</label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={bookingData.date}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="time">Time</label>
                  <input
                    type="time"
                    id="time"
                    name="time"
                    value={bookingData.time}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="passengers">Passengers</label>
                  <select
                    id="passengers"
                    name="passengers"
                    value={bookingData.passengers}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="1">1 Passenger</option>
                    <option value="2">2 Passengers</option>
                    <option value="3">3 Passengers</option>
                    <option value="4">4 Passengers</option>
                    <option value="5">5+ Passengers</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="vehicleType">Vehicle Type</label>
                  <select
                    id="vehicleType"
                    name="vehicleType"
                    value={bookingData.vehicleType}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="economy">Economy</option>
                    <option value="premium">Premium</option>
                    <option value="suv">SUV</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-large">
                Book via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <div className="contact-grid">
            <div className="contact-card">
              <div className="contact-icon">📞</div>
              <h3>Call Us</h3>
              <p>+1 (234) 567-8900</p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">📧</div>
              <h3>Email Us</h3>
              <p>info@quickride.com</p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">💬</div>
              <h3>WhatsApp</h3>
              <button onClick={handleWhatsAppContact} className="btn btn-primary">
                Chat Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>🚖 QuickRide Taxi</h3>
              <p>Your trusted taxi service provider</p>
            </div>
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#booking">Book Now</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Contact Info</h4>
              <p>📞 +1 (234) 567-8900</p>
              <p>📧 info@quickride.com</p>
              <p>📍 123 Main Street, City</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 QuickRide Taxi. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <button className="whatsapp-float" onClick={handleWhatsAppContact} aria-label="Contact on WhatsApp">
        <svg viewBox="0 0 32 32" width="32" height="32">
          <path fill="currentColor" d="M16 0c-8.837 0-16 7.163-16 16 0 2.825 0.737 5.607 2.137 8.048l-2.137 7.952 7.933-2.127c2.42 1.37 5.173 2.127 8.067 2.127 8.837 0 16-7.163 16-16s-7.163-16-16-16zM16 29.467c-2.482 0-4.908-0.646-7.07-1.87l-0.507-0.292-4.713 1.262 1.262-4.669-0.292-0.508c-1.207-2.100-1.847-4.507-1.847-6.923 0-7.435 6.050-13.485 13.485-13.485s13.485 6.050 13.485 13.485c0 7.435-6.050 13.485-13.485 13.485zM21.305 18.405c-0.365-0.183-2.159-1.065-2.494-1.187s-0.578-0.183-0.822 0.183c-0.244 0.365-0.944 1.187-1.157 1.431s-0.426 0.274-0.791 0.091c-0.365-0.183-1.541-0.568-2.935-1.811-1.084-0.968-1.816-2.162-2.029-2.527s-0.022-0.562 0.161-0.744c0.165-0.165 0.365-0.426 0.548-0.639s0.244-0.365 0.365-0.609c0.122-0.244 0.061-0.457-0.030-0.639s-0.822-1.981-1.127-2.713c-0.296-0.713-0.596-0.617-0.822-0.628-0.213-0.011-0.457-0.013-0.7-0.013s-0.639 0.091-0.974 0.457c-0.335 0.365-1.279 1.248-1.279 3.043s1.31 3.532 1.492 3.776c0.183 0.244 2.581 3.936 6.253 5.52 0.874 0.378 1.556 0.604 2.088 0.773 0.878 0.279 1.677 0.24 2.308 0.145 0.704-0.105 2.159-0.883 2.464-1.735s0.305-1.583 0.213-1.735c-0.091-0.152-0.335-0.244-0.7-0.426z"/>
        </svg>
      </button>
    </div>
  );
}

export default App;
