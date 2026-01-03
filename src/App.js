import React, { useMemo, useState } from 'react';
import './App.css';

const WHATSAPP_NUMBER = '919876543210';

const initialForm = {
  name: '',
  phone: '',
  pickup: '',
  dropoff: '',
  datetime: '',
  passengers: '1',
  notes: '',
};

function App() {
  const [formData, setFormData] = useState(initialForm);

  const features = useMemo(
    () => [
      {
        title: '24/7 Availability',
        description: 'Round-the-clock taxi service for airport transfers, city rides and outstation travel.',
        icon: '🕒',
      },
      {
        title: 'Professional Drivers',
        description: 'Licensed, background-verified chauffeurs trained in safe driving and customer courtesy.',
        icon: '🛡️',
      },
      {
        title: 'Comfortable Fleet',
        description: 'Choose from sedans, SUVs, premium MPVs and tempo travellers for every group size.',
        icon: '🚗',
      },
      {
        title: 'Transparent Pricing',
        description: 'Upfront fares with digital receipts and zero surge surprises during peak hours.',
        icon: '💳',
      },
    ],
    []
  );

  const fleetOptions = useMemo(
    () => [
      {
        name: 'City Sedan',
        seats: 'Up to 4 passengers',
        features: ['Perfect for city commutes', 'Air-conditioned comfort', 'Bottled water & phone chargers'],
        image:
          'https://images.unsplash.com/photo-1549921296-3ecf9c8d09a1?auto=format&fit=crop&w=900&q=80',
      },
      {
        name: 'Family SUV',
        seats: 'Up to 6 passengers',
        features: ['Ideal for airport transfers', 'Extra luggage space', 'LED entertainment & Wi-Fi'],
        image:
          'https://images.unsplash.com/photo-1593941707874-ef25b8b3dd61?auto=format&fit=crop&w=900&q=80',
      },
      {
        name: 'Premium MPV',
        seats: 'Up to 10 passengers',
        features: ['Outstation specialists', 'Captain seating available', 'Professional tour guidance'],
        image:
          'https://images.unsplash.com/photo-1471440671318-55bdbb772f93?auto=format&fit=crop&w=900&q=80',
      },
    ],
    []
  );

  const testimonials = useMemo(
    () => [
      {
        name: 'Anjali Sharma',
        role: 'Business Traveler',
        quote:
          'Spotless cab, on-time pickup and courteous driver. My go-to service for every airport run!',
      },
      {
        name: 'Rajat Verma',
        role: 'Event Planner',
        quote:
          'Managed 15 guest transfers in one evening without a hitch. Super reliable team and great communication.',
      },
      {
        name: 'Sunita & Arjun',
        role: 'Family Vacationers',
        quote:
          'Spacious SUV with child seat, friendly driver and transparent pricing. Highly recommended for families.',
      },
    ],
    []
  );

  const handleScrollToBooking = () => {
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}`, '_blank', 'noopener,noreferrer');
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const buildWhatsAppMessage = () => {
    const { name, phone, pickup, dropoff, datetime, passengers, notes } = formData;
    const lines = [
      'Taxi Booking Request',
      `Name: ${name || 'NA'}`,
      `Phone: ${phone || 'NA'}`,
      `Pickup: ${pickup || 'NA'}`,
      `Dropoff: ${dropoff || 'NA'}`,
      `Travel Date & Time: ${datetime || 'NA'}`,
      `Passengers: ${passengers || 'NA'}`,
      notes ? `Notes: ${notes}` : null,
    ].filter(Boolean);
    return encodeURIComponent(lines.join('\n'));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const message = buildWhatsAppMessage();
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank', 'noopener,noreferrer');
    setFormData(initialForm);
  };

  return (
    <div className="app">
      <header className="nav">
        <div className="nav__brand">TexiGo</div>
        <nav className="nav__links">
          <button type="button" onClick={handleScrollToBooking} className="nav__link">
            Book a Ride
          </button>
          <button type="button" onClick={handleWhatsAppClick} className="nav__link nav__link--primary">
            Chat on WhatsApp
          </button>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero__content">
            <span className="hero__badge">Trusted Local Taxi Partner</span>
            <h1 className="hero__title">Book your ride in seconds with TexiGo</h1>
            <p className="hero__subtitle">
              Reliable taxis for city commutes, airport transfers and outstation journeys. Instant confirmations,
              courteous drivers and great fares every time.
            </p>
            <div className="hero__actions">
              <button type="button" className="btn btn--primary" onClick={handleScrollToBooking}>
                Book a Texi Now
              </button>
              <button type="button" className="btn btn--outline" onClick={handleWhatsAppClick}>
                WhatsApp Us
              </button>
            </div>
            <div className="hero__stats">
              <div>
                <strong>12K+</strong>
                <span>Happy Riders</span>
              </div>
              <div>
                <strong>150+</strong>
                <span>Partner Drivers</span>
              </div>
              <div>
                <strong>4.9⭐</strong>
                <span>Service Rating</span>
              </div>
            </div>
          </div>
          <div className="hero__image">
            <img
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80"
              alt="Taxi ready to ride"
            />
          </div>
        </section>

        <section className="features" id="features">
          <h2 className="section-title">Why ride with TexiGo?</h2>
          <div className="features__grid">
            {features.map((feature) => (
              <article key={feature.title} className="feature-card">
                <div className="feature-card__icon" aria-hidden="true">
                  {feature.icon}
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="fleet" id="fleet">
          <div className="fleet__head">
            <h2 className="section-title">Choose the perfect ride</h2>
            <p>Handpicked vehicles with routine maintenance checks and full insurance coverage.</p>
          </div>
          <div className="fleet__grid">
            {fleetOptions.map((vehicle) => (
              <article key={vehicle.name} className="fleet-card">
                <div className="fleet-card__image">
                  <img src={vehicle.image} alt={vehicle.name} loading="lazy" />
                </div>
                <div className="fleet-card__body">
                  <h3>{vehicle.name}</h3>
                  <span className="fleet-card__seats">{vehicle.seats}</span>
                  <ul>
                    {vehicle.features.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="booking" id="booking">
          <div className="booking__intro">
            <h2 className="section-title">Ready to book your texi?</h2>
            <p>
              Share your trip details and we will confirm your ride instantly on WhatsApp and SMS.
            </p>
          </div>
          <form className="booking__form" onSubmit={handleSubmit}>
            <div className="form-row">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-row">
              <label htmlFor="phone">WhatsApp Number</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Phone with country code"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-row">
              <label htmlFor="pickup">Pickup Location</label>
              <input
                id="pickup"
                name="pickup"
                type="text"
                placeholder="Enter pickup address"
                value={formData.pickup}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-row">
              <label htmlFor="dropoff">Drop Location</label>
              <input
                id="dropoff"
                name="dropoff"
                type="text"
                placeholder="Enter destination"
                value={formData.dropoff}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-row form-row--split">
              <div>
                <label htmlFor="datetime">Pickup Date &amp; Time</label>
                <input
                  id="datetime"
                  name="datetime"
                  type="datetime-local"
                  value={formData.datetime}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label htmlFor="passengers">Passengers</label>
                <select
                  id="passengers"
                  name="passengers"
                  value={formData.passengers}
                  onChange={handleChange}
                >
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5</option>
                  <option value="6">6</option>
                  <option value="7+">7+</option>
                </select>
              </div>
            </div>
            <div className="form-row">
              <label htmlFor="notes">Special Instructions</label>
              <textarea
                id="notes"
                name="notes"
                placeholder="Child seat, airport gate, luggage, etc."
                value={formData.notes}
                onChange={handleChange}
                rows={3}
              />
            </div>
            <button type="submit" className="btn btn--primary btn--full">Confirm via WhatsApp</button>
          </form>
        </section>

        <section className="testimonials" id="reviews">
          <h2 className="section-title">Loved by riders across the city</h2>
          <div className="testimonials__grid">
            {testimonials.map((testimonial) => (
              <figure key={testimonial.name} className="testimonial-card">
                <blockquote>“{testimonial.quote}”</blockquote>
                <figcaption>
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="contact__card">
            <h2 className="section-title">Need instant assistance?</h2>
            <p>Call us or drop a WhatsApp message and our support team will confirm your booking right away.</p>
            <div className="contact__actions">
              <a className="btn btn--primary" href="tel:+919876543210">
                Call Now
              </a>
              <a
                className="btn btn--outline"
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Support
              </a>
            </div>
            <ul className="contact__details">
              <li>
                <span>📍</span>
                <div>
                  <strong>Service Areas</strong>
                  <p>City center, airports, tech parks, interstate routes.</p>
                </div>
              </li>
              <li>
                <span>📧</span>
                <div>
                  <strong>Email</strong>
                  <p>hello@texigo.cab</p>
                </div>
              </li>
              <li>
                <span>🕐</span>
                <div>
                  <strong>Operating Hours</strong>
                  <p>Bookings accepted 24/7</p>
                </div>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} TexiGo Rides. All rights reserved.</p>
        <div className="footer__links">
          <a href="#features">Service Features</a>
          <a href="#fleet">Fleet</a>
          <a href="#booking">Book Now</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
