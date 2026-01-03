# 🚖 QuickRide Taxi - Taxi Booking Website

A fully responsive taxi booking website built with React. Users can book rides and contact the service directly via WhatsApp.

## Features

✨ **Key Features:**
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🚖 Easy ride booking form
- 💬 WhatsApp integration for instant booking and contact
- 🎨 Modern, professional UI with smooth animations
- 🚗 Multiple vehicle types (Economy, Premium, SUV)
- 🕐 24/7 service information
- 📍 Pickup and drop-off location selection
- 📅 Date and time scheduling
- 👥 Passenger count selection

## Sections

1. **Navigation Bar** - Sticky navigation with quick links
2. **Hero Section** - Eye-catching banner with call-to-action buttons
3. **Features Section** - Highlights key benefits (24/7 service, professional drivers, affordable rates, safe rides)
4. **Services Section** - Display different taxi types with pricing tiers
5. **Booking Form** - Complete booking form with WhatsApp integration
6. **Contact Section** - Multiple contact methods including WhatsApp
7. **Footer** - Company information and quick links
8. **Floating WhatsApp Button** - Always accessible contact button

## WhatsApp Integration

The website includes two ways to contact via WhatsApp:

1. **Booking Form Submission**: When users fill out the booking form and submit, it opens WhatsApp with a pre-filled message containing all booking details.

2. **Direct Contact Buttons**: Multiple "Contact on WhatsApp" buttons throughout the site for general inquiries.

### How to Configure WhatsApp Number

In `src/App.js`, update the phone number in two places:

```javascript
const phoneNumber = '1234567890'; // Replace with your WhatsApp business number
```

**Format**: Use international format without '+' or spaces (e.g., '1234567890' for US, '447123456789' for UK)

## Installation & Setup

1. **Install Dependencies**
```bash
npm install
```

2. **Start Development Server**
```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

3. **Build for Production**
```bash
npm run build
```

## Customization

### Update Company Information

Edit `src/App.js` to update:
- Company name (currently "QuickRide Taxi")
- Phone numbers
- Email addresses
- WhatsApp number
- Service descriptions

### Modify Colors

Edit `src/App.css` to change the color scheme:

```css
:root {
  --primary-color: #ffc107;      /* Yellow - main brand color */
  --secondary-color: #212529;    /* Dark gray/black */
  --accent-color: #ff9800;       /* Orange accent */
}
```

### Add More Vehicle Types

In `src/App.js`, add more service cards in the Services Section:

```javascript
<div className="service-card">
  <div className="service-image">🚗</div>
  <h3>Your Vehicle Type</h3>
  <p>Description</p>
  <ul className="service-features">
    <li>Feature 1</li>
    <li>Feature 2</li>
    <li>Feature 3</li>
  </ul>
  <button onClick={handleWhatsAppContact} className="btn btn-outline">Book Now</button>
</div>
```

## Responsive Design

The website is fully responsive with breakpoints for:
- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## Technologies Used

- **React** - Frontend framework
- **CSS3** - Styling with CSS Grid and Flexbox
- **WhatsApp API** - Direct messaging integration
- **React Hooks** - State management (useState)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Deployment

This app can be deployed to:
- **Vercel**: `vercel deploy`
- **Netlify**: Drag and drop the `build` folder
- **GitHub Pages**: Follow Create React App deployment guide
- **Any static hosting service**

## License

This project is open source and available for personal and commercial use.

## Support

For issues or questions, please contact via WhatsApp or email as shown on the website.

---

**Built with ❤️ using React**
