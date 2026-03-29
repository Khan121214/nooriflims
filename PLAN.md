# Noori Flims - Wedding Photography Website Plan

## 📋 Project Overview

**Business Name:** Noori Flims  
**Services:** Wedding, Engagement, Ceremonies, Photography, Videography, Arrangements  
**Contact:**
- WhatsApp: +93794598807
- Email: jk.khb2050@gmail.com
- Address: California, Sacramento

**Technology:** HTML, CSS, JavaScript (Simple & Lightweight)  
**Admin:** Simple admin panel for content management

---

## 🎨 Design Concept

### Color Palette (Elegant Wedding Theme)
- **Primary:** #D4AF37 (Gold) - Luxury and elegance
- **Secondary:** #F5F5DC (Beige) - Soft and romantic
- **Accent:** #8B4513 (Saddle Brown) - Warmth and earthiness
- **Text:** #2C2C2C (Dark Gray) - Readability
- **Background:** #FFFFFF (White) - Clean and modern
- **Highlight:** #E8E8E8 (Light Gray) - Subtle accents

### Typography
- **Headings:** Playfair Display (Elegant serif font)
- **Body:** Lato (Clean, modern sans-serif)
- **Accent:** Great Vibes (Script font for special elements)

### Design Principles
- Clean, minimalist layout with plenty of white space
- Elegant animations and smooth transitions
- High-quality imagery focus
- Mobile-first responsive design
- Intuitive navigation

---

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
│   ├── responsive.css       # Responsive design
│   ├── animations.css       # Animations & transitions
│   └── admin.css            # Admin panel styles
├── js/
│   ├── main.js              # Main JavaScript
│   ├── gallery.js           # Gallery functionality
│   ├── forms.js             # Form handling
│   ├── admin.js             # Admin panel logic
│   └── storage.js           # Local storage utilities
├── images/
│   ├── logo.png             # Company logo
│   ├── hero/                # Hero section images
│   ├── gallery/             # Portfolio images
│   ├── services/            # Service images
│   └── icons/               # Custom icons
└── README.md                # Documentation
```

---

## 📄 Page Details

### 1. Home Page (index.html)
**Sections:**
- **Hero Section:** Full-screen background with elegant typography
  - Business name: "Noori Flims"
  - Tagline: "Capturing Your Precious Moments"
  - Call-to-action buttons: "View Portfolio" & "Book Now"
  
- **Services Overview:** Grid of 6 main services
  - Wedding Photography
  - Engagement Sessions
  - Ceremony Coverage
  - Professional Videography
  - Event Arrangements
  - Custom Packages
  
- **Featured Gallery:** Masonry grid with lightbox
  - 8-12 best portfolio images
  - Hover effects with captions
  
- **Testimonials:** Client reviews carousel
  - 3-4 testimonial cards
  - Star ratings
  
- **Why Choose Us:** Icon-based feature list
  - Professional equipment
  - Experienced team
  - Custom packages
  - Quick delivery
  
- **Contact CTA:** WhatsApp button + contact info

### 2. About Us Page (about.html)
**Sections:**
- **Hero Banner:** Page title with background
- **Our Story:** Company history and mission
- **Team Section:** Photographer/videographer profiles
- **Our Values:** Quality, creativity, reliability
- **Statistics:** Years of experience, events covered, happy clients
- **Call-to-action:** Book your event

### 3. Services Page (services.html)
**Sections:**
- **Service Categories:** Detailed cards for each service
  - Wedding Photography
    - Pre-wedding shoots
    - Wedding day coverage
    - Reception photography
    - Album design
    
  - Engagement Sessions
    - Couple portraits
    - Location shoots
    - Theme-based sessions
    
  - Ceremony Coverage
    - Religious ceremonies
    - Cultural events
    - Family gatherings
    
  - Professional Videography
    - Cinematic films
    - Highlight reels
    - Full event coverage
    
  - Event Arrangements
    - Decoration coordination
    - Venue setup
    - Timeline management
    
  - Custom Packages
    - Tailored solutions
    - Budget-friendly options
    - All-inclusive packages

- **Pricing Section:** Package comparison table
- **FAQ:** Common questions and answers

### 4. Gallery Page (gallery.html)
**Features:**
- **Filter Tabs:** All, Wedding, Engagement, Ceremonies, Video
- **Masonry Grid:** Responsive image layout
- **Lightbox:** Full-screen image viewer
- **Video Player:** Embedded video support
- **Categories:** Organized by event type
- **Load More:** Pagination for large galleries

### 5. Booking Form Page (booking.html)
**Form Fields:**
- **Personal Information:**
  - Full Name *
  - Email Address *
  - Phone Number *
  - WhatsApp Number
  
- **Event Details:**
  - Event Type * (Wedding, Engagement, Ceremony, Other)
  - Event Date * (Date picker)
  - Event Time
  - Venue/Location *
  - Expected Guest Count
  
- **Service Selection:**
  - Photography (Checkbox)
  - Videography (Checkbox)
  - Arrangements (Checkbox)
  - Custom Package Request
  
- **Additional Information:**
  - Budget Range
  - Special Requirements
  - How did you hear about us?
  
- **Terms & Conditions:**
  - Agreement checkbox
  - Submit button

**Features:**
- Form validation
- Date picker (minimum date: today)
- WhatsApp integration
- Confirmation modal
- Email notification simulation

### 6. Contact Page (contact.html)
**Sections:**
- **Contact Information:**
  - Address: California, Sacramento
  - Email: jk.khb2050@gmail.com
  - WhatsApp: +93794598807
  - Business hours
  
- **Contact Form:**
  - Name
  - Email
  - Subject
  - Message
  
- **WhatsApp Direct Chat:** Click-to-chat button
- **Map Integration:** Google Maps embed (placeholder)
- **Social Media Links:** Instagram, Facebook, YouTube

---

## 🔐 Admin Dashboard

### Admin Login (admin/login.html)
- Simple password protection
- Remember me option
- Secure session management

### Dashboard Home (admin/dashboard.html)
**Features:**
- **Quick Stats:**
  - Total bookings this month
  - Pending requests
  - Completed events
  - Revenue overview
  
- **Recent Activity:**
  - Latest form submissions
  - Recent gallery uploads
  - Upcoming events
  
- **Quick Actions:**
  - Add new gallery image
  - View pending bookings
  - Edit page content

### Page Content Manager (admin/pages.html)
**Editable Elements:**
- Page titles and descriptions
- Hero section content
- Service descriptions
- Testimonials
- Contact information
- About us content

**Features:**
- Live preview
- Save changes to local storage
- Reset to default option

### Form Submissions Viewer (admin/submissions.html)
**Features:**
- Table view of all submissions
- Filter by date, status, event type
- Search functionality
- Export to CSV
- Mark as read/processed
- Delete submissions

### Gallery Manager (admin/gallery-manager.html)
**Features:**
- Upload new images
- Organize by category
- Edit captions and descriptions
- Delete images
- Reorder gallery
- Bulk operations

### Services Manager (admin/services-manager.html)
**Features:**
- Edit service names
- Update descriptions
- Modify pricing
- Add/remove services
- Toggle service visibility

### Settings Page (admin/settings.html)
**Editable Settings:**
- Business name
- Contact information
- Social media links
- WhatsApp number
- Email address
- Business address
- Operating hours
- Logo upload

---

## 💻 Technical Implementation

### CSS Features
- CSS Grid and Flexbox for layouts
- CSS Custom Properties (variables)
- Smooth transitions and animations
- Media queries for responsiveness
- Print styles for booking confirmations

### JavaScript Features
- Form validation
- Local storage for data persistence
- Image lightbox functionality
- Smooth scrolling
- Mobile menu toggle
- Admin authentication
- Dynamic content loading
- WhatsApp integration

### Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

### Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

## 🎯 Key Features

### User-Facing Features
1. **Beautiful Design:** Elegant, wedding-themed aesthetics
2. **Easy Navigation:** Intuitive menu and clear CTAs
3. **Service Showcase:** Detailed service descriptions
4. **Portfolio Gallery:** Filterable image/video gallery
5. **Booking System:** Comprehensive date request form
6. **WhatsApp Integration:** Direct chat functionality
7. **Contact Options:** Multiple ways to reach out
8. **Mobile Responsive:** Works on all devices

### Admin Features
1. **Content Management:** Edit any page content
2. **Booking Management:** View and process requests
3. **Gallery Control:** Upload and organize media
4. **Service Updates:** Modify offerings and pricing
5. **Settings Control:** Update business information
6. **Data Export:** Download submissions and reports

---

## 📱 WhatsApp Integration

**Implementation:**
- Click-to-chat buttons throughout the site
- Pre-filled messages for different services
- Direct link: `https://wa.me/93794598807`
- Custom messages for:
  - General inquiry
  - Booking request
  - Service question
  - Gallery feedback

---

## 🚀 Implementation Order

1. **Phase 1:** Project setup and structure
2. **Phase 2:** Main website pages (Home, About, Services)
3. **Phase 3:** Gallery and Booking form
4. **Phase 4:** Contact page and WhatsApp integration
5. **Phase 5:** Admin dashboard and login
6. **Phase 6:** Admin management pages
7. **Phase 7:** Testing and polish
8. **Phase 8:** Documentation and final review

---

## ✅ Success Criteria

- [ ] All pages load correctly
- [ ] Forms validate and submit properly
- [ ] Gallery displays and filters correctly
- [ ] Admin can edit all content
- [ ] Responsive design works on all devices
- [ ] WhatsApp integration functions properly
- [ ] Local storage saves admin changes
- [ ] All links and navigation work
- [ ] Beautiful, professional appearance
- [ ] Fast loading times

---

## 📝 Notes

- All data will be stored in browser's local storage
- No backend server required
- Images should be optimized for web
- Consider adding a favicon
- Test on multiple browsers
- Ensure accessibility standards
- Add loading states for better UX

---

**Ready to proceed with implementation?**  
This plan covers all aspects of your wedding photography website. Once you approve, I'll switch to Code mode and start building the website step by step.