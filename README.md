# Noori Flims - Wedding Photography Website

A beautiful, professional wedding photography and videography website with a complete admin dashboard for managing bookings, gallery, and content.

## 📋 Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Pages](#pages)
- [Admin Dashboard](#admin-dashboard)
- [Technologies Used](#technologies-used)
- [Getting Started](#getting-started)
- [Usage](#usage)
- [Admin Access](#admin-access)
- [Customization](#customization)
- [Browser Support](#browser-support)
- [License](#license)

## ✨ Features

### Public Website
- **Beautiful Design**: Elegant wedding-themed design with gold, beige, and brown color palette
- **Responsive Layout**: Fully responsive for mobile, tablet, and desktop devices
- **Smooth Animations**: CSS animations and transitions for enhanced user experience
- **Image Gallery**: Filterable portfolio with lightbox viewer
- **Booking Form**: Comprehensive date registration and service request form
- **WhatsApp Integration**: Direct chat functionality with pre-filled messages
- **Contact Options**: Multiple ways to reach out (email, WhatsApp, contact form)
- **Testimonials**: Client reviews and ratings section
- **Services Showcase**: Detailed service descriptions with pricing packages

### Admin Dashboard
- **Secure Login**: Password-protected admin access
- **Dashboard Overview**: Stats, recent submissions, and quick actions
- **Form Submissions**: View, filter, and manage all booking requests
- **Page Content Manager**: Edit titles, descriptions, and content for all pages
- **Gallery Manager**: Upload, organize, and delete images
- **Services Manager**: Add, edit, and remove services and pricing packages
- **Settings**: Update business information, contact details, and social links
- **Data Export/Import**: Backup and restore all data

## 📁 Project Structure

```
noori-flims/
├── index.html                 # Home page
├── about.html                 # About us page
├── services.html              # Services page
├── gallery.html               # Portfolio/Gallery page
├── booking.html               # Booking request form
├── contact.html               # Contact page
├── admin/
│   ├── login.html            # Admin login
│   ├── dashboard.html        # Admin dashboard
│   ├── pages.html            # Page content manager
│   ├── submissions.html      # Form submissions viewer
│   ├── gallery-manager.html  # Gallery management
│   ├── services-manager.html # Services management
│   └── settings.html         # Business settings
├── css/
│   ├── style.css            # Main styles
│   └── admin.css            # Admin panel styles
├── js/
│   ├── main.js              # Main JavaScript
│   └── admin.js             # Admin panel logic
└── README.md                # This file
```

## 📄 Pages

### Public Pages

1. **Home Page** (`index.html`)
   - Hero section with business name and tagline
   - Services overview grid
   - Featured gallery preview
   - Client testimonials
   - Why choose us section
   - Contact information
   - WhatsApp integration

2. **About Us** (`about.html`)
   - Company story and history
   - Mission and values
   - Team profiles
   - Statistics (events covered, years experience, etc.)

3. **Services** (`services.html`)
   - Wedding Photography
   - Engagement Sessions
   - Ceremony Coverage
   - Professional Videography
   - Event Arrangements
   - Custom Packages with pricing
   - FAQ section

4. **Gallery** (`gallery.html`)
   - Filterable image gallery (All, Wedding, Engagement, Ceremony, Video)
   - Lightbox viewer
   - Load more functionality
   - Featured videos section

5. **Booking Form** (`booking.html`)
   - Personal information fields
   - Event details (type, date, time, venue, guest count)
   - Service selection checkboxes
   - Budget range selector
   - Special requirements textarea
   - Form validation
   - Confirmation modal

6. **Contact** (`contact.html`)
   - Contact information (address, email, WhatsApp, hours)
   - Contact form
   - WhatsApp direct chat button
   - Service area information
   - FAQ section

## 🔐 Admin Dashboard

### Access
- **URL**: `admin/login.html`
- **Default Password**: `noori2024`

### Dashboard Features

1. **Dashboard Home** (`admin/dashboard.html`)
   - Total submissions count
   - Pending bookings
   - Confirmed bookings
   - Gallery images count
   - Quick action buttons
   - Recent submissions table
   - Upcoming events list

2. **Form Submissions** (`admin/submissions.html`)
   - View all submissions
   - Filter by type (booking, contact, quick inquiry)
   - Filter by status (pending, confirmed, completed, cancelled)
   - Search by name or email
   - View submission details
   - Update status
   - Delete submissions
   - Export to CSV

3. **Page Content Manager** (`admin/pages.html`)
   - Select page to edit (Home, About, Services, Gallery, Contact)
   - Edit hero titles and subtitles
   - Edit page descriptions
   - Live preview
   - Reset to default

4. **Gallery Manager** (`admin/gallery-manager.html`)
   - Upload new images
   - Drag and drop support
   - Add title, category, and description
   - Filter by category
   - Delete images

5. **Services Manager** (`admin/services-manager.html`)
   - Add new services
   - Edit existing services
   - Delete services
   - Manage pricing packages
   - Add features list

6. **Settings** (`admin/settings.html`)
   - Business name and tagline
   - Contact information (email, WhatsApp, address)
   - Business hours
   - Social media links (Facebook, Instagram, YouTube)
   - Change admin password
   - Export all data
   - Import data from backup
   - Clear all data

## 💻 Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with custom properties, flexbox, and grid
- **JavaScript**: Vanilla JS for interactivity
- **Font Awesome**: Icons
- **Google Fonts**: Playfair Display, Lato, Great Vibes
- **Local Storage**: Data persistence for admin changes

## 🚀 Getting Started

1. **Download or Clone**
   ```bash
   git clone https://github.com/yourusername/noori-flims.git
   ```

2. **Open in Browser**
   - Simply open `index.html` in your web browser
   - No server required - works directly from file system

3. **Access Admin Dashboard**
   - Navigate to `admin/login.html`
   - Use password: `noori2024`

## 📖 Usage

### For Visitors

1. Browse the website to view services and portfolio
2. Click "Book Now" to submit a booking request
3. Fill out the form with event details
4. Use WhatsApp button for quick inquiries
5. View gallery with filtering options

### For Administrators

1. Login to admin dashboard at `admin/login.html`
2. View submissions and update their status
3. Upload and manage gallery images
4. Edit page content and business information
5. Add or modify services and pricing
6. Export data for backup

## 🔧 Customization

### Changing Colors

Edit `css/style.css` and modify the CSS custom properties:

```css
:root {
  --primary-gold: #D4AF37;
  --secondary-beige: #F5F5DC;
  --accent-brown: #8B4513;
  /* ... other colors */
}
```

### Changing Fonts

Update the Google Fonts link in HTML files and modify:

```css
:root {
  --font-heading: 'Playfair Display', serif;
  --font-body: 'Lato', sans-serif;
  --font-accent: 'Great Vibes', cursive;
}
```

### Updating Business Information

1. Login to admin dashboard
2. Go to Settings
3. Update business name, contact info, social links
4. Save changes

### Adding New Services

1. Login to admin dashboard
2. Go to Services Manager
3. Click "Add New Service"
4. Fill in service details
5. Save

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome for Android)

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔒 Security Notes

- Admin password is stored in localStorage (for demo purposes)
- In production, implement proper server-side authentication
- Consider using HTTPS for all pages
- Implement CSRF protection for forms

## 📞 Contact Information

- **Business Name**: Noori Flims
- **Email**: jk.khb2050@gmail.com
- **WhatsApp**: +93794598807
- **Address**: California, Sacramento

## 📄 License

This project is created for Noori Flims. All rights reserved.

## 🙏 Acknowledgments

- Font Awesome for icons
- Google Fonts for typography
- Unsplash for sample images (in demo)

---

**Built with ❤️ for capturing beautiful moments**