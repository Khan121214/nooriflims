/* ============================================
   Noori Flims - Admin JavaScript
   ============================================ */

// ============================================
// Authentication
// ============================================
function checkAuth() {
  const isLoggedIn = localStorage.getItem('noori_admin_logged_in');
  const expiry = localStorage.getItem('noori_admin_expiry');
  
  if (isLoggedIn !== 'true') {
    return false;
  }
  
  if (expiry && new Date().getTime() > parseInt(expiry)) {
    // Session expired
    logout();
    return false;
  }
  
  return true;
}

function logout() {
  localStorage.removeItem('noori_admin_logged_in');
  localStorage.removeItem('noori_admin_expiry');
  window.location.href = 'login.html';
}

// ============================================
// Data Management
// ============================================
function getSubmissions() {
  return JSON.parse(localStorage.getItem('noori_submissions') || '[]');
}

function saveSubmissions(submissions) {
  localStorage.setItem('noori_submissions', JSON.stringify(submissions));
}

function getGallery() {
  return JSON.parse(localStorage.getItem('noori_gallery') || '[]');
}

function saveGallery(gallery) {
  localStorage.setItem('noori_gallery', JSON.stringify(gallery));
}

function getSettings() {
  return JSON.parse(localStorage.getItem('noori_settings') || '{}');
}

function saveSettings(settings) {
  localStorage.setItem('noori_settings', JSON.stringify(settings));
}

function getPageContent() {
  return JSON.parse(localStorage.getItem('noori_page_content') || '{}');
}

function savePageContent(content) {
  localStorage.setItem('noori_page_content', JSON.stringify(content));
}

// ============================================
// Utility Functions
// ============================================
function formatDate(dateString) {
  if (!dateString) return 'N/A';
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('en-US', options);
}

function formatDateTime(dateString) {
  if (!dateString) return 'N/A';
  const options = { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  };
  return new Date(dateString).toLocaleDateString('en-US', options);
}

function showNotification(message, type = 'success') {
  // Remove existing notification
  const existing = document.querySelector('.admin-notification');
  if (existing) {
    existing.remove();
  }
  
  const notification = document.createElement('div');
  notification.className = `admin-notification admin-notification-${type}`;
  
  const colors = {
    success: '#28A745',
    error: '#DC3545',
    info: '#D4AF37',
    warning: '#FFC107'
  };
  
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${colors[type] || colors.info};
    color: white;
    padding: 15px 25px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    z-index: 10000;
    animation: slideIn 0.3s ease;
    max-width: 400px;
  `;
  
  notification.textContent = message;
  document.body.appendChild(notification);
  
  // Add animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
  `;
  document.head.appendChild(style);
  
  // Auto remove after 3 seconds
  setTimeout(() => {
    notification.style.animation = 'slideIn 0.3s ease reverse';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

function exportToCSV(data, filename) {
  if (!data || data.length === 0) {
    showNotification('No data to export', 'error');
    return;
  }
  
  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(','),
    ...data.map(row => headers.map(header => {
      let cell = row[header] || '';
      // Escape quotes and wrap in quotes if contains comma
      if (typeof cell === 'string' && (cell.includes(',') || cell.includes('"'))) {
        cell = '"' + cell.replace(/"/g, '""') + '"';
      }
      return cell;
    }).join(','))
  ].join('\n');
  
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
}

// ============================================
// Submissions Management
// ============================================
function updateSubmissionStatus(id, status) {
  const submissions = getSubmissions();
  const index = submissions.findIndex(s => s.id === id);
  
  if (index !== -1) {
    submissions[index].status = status;
    saveSubmissions(submissions);
    showNotification(`Status updated to ${status}`, 'success');
    return true;
  }
  
  return false;
}

function deleteSubmission(id) {
  if (!confirm('Are you sure you want to delete this submission?')) {
    return false;
  }
  
  const submissions = getSubmissions();
  const filtered = submissions.filter(s => s.id !== id);
  saveSubmissions(filtered);
  showNotification('Submission deleted', 'success');
  return true;
}

// ============================================
// Gallery Management
// ============================================
function addGalleryImage(imageData) {
  const gallery = getGallery();
  imageData.id = Date.now();
  imageData.uploadedAt = new Date().toISOString();
  gallery.unshift(imageData);
  saveGallery(gallery);
  showNotification('Image added to gallery', 'success');
  return imageData;
}

function deleteGalleryImage(id) {
  if (!confirm('Are you sure you want to delete this image?')) {
    return false;
  }
  
  const gallery = getGallery();
  const filtered = gallery.filter(img => img.id !== id);
  saveGallery(filtered);
  showNotification('Image deleted', 'success');
  return true;
}

function updateGalleryImage(id, updates) {
  const gallery = getGallery();
  const index = gallery.findIndex(img => img.id === id);
  
  if (index !== -1) {
    gallery[index] = { ...gallery[index], ...updates };
    saveGallery(gallery);
    showNotification('Image updated', 'success');
    return true;
  }
  
  return false;
}

// ============================================
// Settings Management
// ============================================
function loadSettings() {
  const settings = getSettings();
  
  // Default settings
  const defaults = {
    businessName: 'Noori Flims',
    email: 'jk.khb2050@gmail.com',
    whatsapp: '+93794598807',
    address: 'California, Sacramento',
    businessHours: 'Mon - Sat: 9:00 AM - 7:00 PM',
    facebook: '',
    instagram: '',
    youtube: '',
    aboutText: 'Professional wedding photography, videography, and event arrangements in Sacramento, California.',
    heroTitle: 'Noori Flims',
    heroSubtitle: 'Capturing Your Precious Moments'
  };
  
  return { ...defaults, ...settings };
}

function saveSettingsToStorage(settings) {
  saveSettings(settings);
  showNotification('Settings saved successfully', 'success');
}

// ============================================
// Page Content Management
// ============================================
function loadPageContent() {
  const content = getPageContent();
  
  // Default content
  const defaults = {
    home: {
      heroTitle: 'Noori Flims',
      heroSubtitle: 'Capturing Your Precious Moments',
      heroDescription: 'Professional wedding photography, videography, and event arrangements in Sacramento, California.'
    },
    about: {
      pageTitle: 'About Us',
      pageSubtitle: 'Get to Know Us'
    },
    services: {
      pageTitle: 'Our Services',
      pageSubtitle: 'What We Offer'
    },
    gallery: {
      pageTitle: 'Portfolio Gallery',
      pageSubtitle: 'Our Work'
    },
    contact: {
      pageTitle: 'Contact Us',
      pageSubtitle: 'Get in Touch'
    }
  };
  
  return { ...defaults, ...content };
}

function savePageContentToStorage(content) {
  savePageContent(content);
  showNotification('Page content saved successfully', 'success');
}

// ============================================
// Export Functions
// ============================================
window.AdminUtils = {
  checkAuth,
  logout,
  getSubmissions,
  saveSubmissions,
  getGallery,
  saveGallery,
  getSettings,
  saveSettings,
  getPageContent,
  savePageContent,
  formatDate,
  formatDateTime,
  showNotification,
  exportToCSV,
  updateSubmissionStatus,
  deleteSubmission,
  addGalleryImage,
  deleteGalleryImage,
  updateGalleryImage,
  loadSettings,
  saveSettingsToStorage,
  loadPageContent,
  savePageContentToStorage
};