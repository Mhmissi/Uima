# UIMA - Artisan Woodcraft & Natural Products

A modern, elegant marketplace website for UIMA, specializing in handmade woodcraft and natural products from Tunisia.

## 🚀 Features

- **Modern Design**: Elegant, responsive design with warm earthy colors
- **Product Management**: Complete product catalog with categories and filtering
- **Shopping Cart**: Interactive cart with real-time updates
- **Contact System**: Integrated contact form with email notifications
- **Admin Panel**: Full admin interface for managing products, orders, and messages
- **Database System**: Local JSON database with localStorage backup
- **Mobile Responsive**: Optimized for all devices

## 📁 File Structure

```
UIMA/
├── index.html          # Homepage
├── products.html       # Products catalog
├── about.html          # About page
├── contact.html        # Contact page
├── admin.html          # Admin panel
├── test.html           # Test page for debugging
├── database.js         # Database management system
├── database.json       # Product and settings data
├── script.js           # Main JavaScript functionality
├── styles.css          # Main stylesheet
├── logo.jpeg           # Main logo
├── favicon.svg         # Favicon
└── [product images]    # Product images
```

## 🛠️ Recent Fixes

### Database Issues Fixed:
- ✅ Added proper database initialization with ready state
- ✅ Fixed async/await handling for database operations
- ✅ Added error handling for missing elements
- ✅ Improved localStorage backup system
- ✅ Added fallback data when database.json is unavailable

### JavaScript Issues Fixed:
- ✅ Fixed DOM element initialization timing
- ✅ Added proper error handling for missing images
- ✅ Improved cart functionality with null checks
- ✅ Fixed contact form submission handling
- ✅ Added proper async/await patterns

### Image Issues Fixed:
- ✅ Added fallback images for missing product images
- ✅ Verified all image files are present
- ✅ Added onerror handlers for image loading

### General Improvements:
- ✅ Better error handling throughout the application
- ✅ Improved loading states and user feedback
- ✅ Enhanced mobile responsiveness
- ✅ Added comprehensive test page

## 🚀 Getting Started

1. **Clone or download** the project files
2. **Open** `index.html` in a web browser
3. **For testing**: Open `test.html` to verify all functionality
4. **For admin access**: Navigate to `admin.html`

## 📱 Pages

### Homepage (`index.html`)
- Hero section with featured products
- Category showcase
- About section
- Contact information

### Products (`products.html`)
- Complete product catalog
- Category filtering
- Product details
- Add to cart functionality

### About (`about.html`)
- Company story and values
- Craftsmanship process
- Team information

### Contact (`contact.html`)
- Contact form with email integration
- Contact information
- Location details

### Admin Panel (`admin.html`)
- Product management
- Order tracking
- Message management
- Settings configuration

## 🛒 Shopping Cart Features

- Add/remove products
- Quantity adjustment
- Real-time total calculation
- Persistent cart data
- Checkout process

## 📧 Contact Form

- Integrated with Formspree for email delivery
- Form validation
- Success/error notifications
- Database storage for backup

## 🗄️ Database System

The website uses a local JSON database with the following features:

- **Products**: Complete product catalog with images, prices, and details
- **Categories**: Product categorization system
- **Orders**: Order tracking and management
- **Messages**: Contact form submissions
- **Settings**: Site configuration and contact info
- **Reviews**: Product review system

### Database Operations:
- Load from `database.json`
- Fallback to built-in data if file unavailable
- localStorage backup for persistence
- Export/import functionality

## 🎨 Design Features

- **Color Scheme**: Warm earthy tones (browns, creams, natural colors)
- **Typography**: Elegant fonts (Playfair Display, Inter)
- **Animations**: Smooth transitions and hover effects
- **Responsive**: Mobile-first design approach
- **Accessibility**: Proper contrast and keyboard navigation

## 🔧 Technical Details

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Database**: Local JSON with JavaScript management
- **Email**: Formspree integration
- **Icons**: Font Awesome
- **Fonts**: Google Fonts

## 🐛 Troubleshooting

If you encounter issues:

1. **Check the test page**: Open `test.html` to run diagnostics
2. **Clear browser cache**: Refresh with Ctrl+F5
3. **Check console**: Open browser developer tools for error messages
4. **Verify files**: Ensure all files are in the same directory

## 📞 Support

For technical support or questions:
- Email: hmissihmissi350@gmail.com
- Phone: +216 92 260 837

## 📄 License

This project is created for UIMA brand. All rights reserved.

---

**UIMA** - Artisan woodcraft and natural products from the heart of Tunisia 