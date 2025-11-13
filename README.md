# Omari's Auto Repair Website

A professional, multi-page website for Omari's Auto Repair business. Built with vanilla HTML, CSS, and JavaScript for optimal performance and GitHub Pages compatibility.

## Features

- **Multi-page Navigation**: Home, Services, About, and Contact pages
- **Responsive Design**: Fully responsive and mobile-friendly
- **Service Showcase**: Comprehensive list of auto repair services with competitive pricing
- **Testimonials**: Customer reviews and testimonials
- **Contact Form**: Functional contact form with validation
- **Modern UI**: Clean, professional design with smooth animations
- **GitHub Pages Ready**: Optimized for easy deployment on GitHub Pages

## Pages

1. **Home** (`index.html`) - Hero section, service preview, why choose us, testimonials
2. **Services** (`services.html`) - Detailed service listings with pricing
3. **About** (`about.html`) - About Omari, values, story, and statistics
4. **Contact** (`contact.html`) - Contact information and inquiry form

## Deployment to GitHub Pages

### Method 1: Using GitHub Web Interface

1. Create a new repository on GitHub (e.g., `omari-auto-repair`)
2. Upload all files to the repository
3. Go to Settings → Pages
4. Under "Source", select the branch (usually `main` or `master`)
5. Select the root folder (`/`)
6. Click Save
7. Your site will be available at `https://yourusername.github.io/omari-auto-repair/`

### Method 2: Using Git Command Line

```bash
# Initialize git repository
git init

# Add all files
git add .

# Commit files
git commit -m "Initial commit"

# Add remote repository (replace with your repository URL)
git remote add origin https://github.com/yourusername/omari-auto-repair.git

# Push to GitHub
git branch -M main
git push -u origin main
```

Then follow steps 3-7 from Method 1.

## Customization

### Update Contact Information

Edit the following files to update contact details:
- All HTML files: Update phone, email, and address in the footer
- `contact.html`: Update contact methods section

### Replace Placeholder Images

1. Replace the hero background image URL in `index.html` (line with `hero-overlay`)
2. Replace the about page image URL in `about.html` (line with `placeholder-image`)
3. You can use your own images or update the Unsplash URLs

### Update Business Information

- **Business Name**: Search and replace "Omari's Auto Repair" across all files
- **Services & Pricing**: Edit `services.html` to update service descriptions and prices
- **About Content**: Edit `about.html` to customize Omari's story and values
- **Testimonials**: Update testimonials in `index.html` and `about.html`

### Color Scheme

Edit CSS variables in `styles.css` (lines 4-12) to customize colors:

```css
:root {
    --primary-color: #2563eb;      /* Main brand color */
    --primary-dark: #1e40af;       /* Darker shade for hover states */
    --secondary-color: #f59e0b;    /* Accent color */
    /* ... other variables */
}
```

## File Structure

```
Mekanic/
├── index.html          # Home page
├── services.html       # Services page
├── about.html          # About page
├── contact.html        # Contact page
├── styles.css          # Main stylesheet
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Email Form Setup

The website includes EmailJS integration to send form submissions directly to your email. **Follow these steps to enable email functionality:**

1. **Read the setup guide**: Open `EMAILJS_SETUP.md` for detailed step-by-step instructions
2. **Create a free EmailJS account** at [emailjs.com](https://www.emailjs.com/) (200 free emails/month)
3. **Update `emailjs-config.js`** with your EmailJS credentials
4. **Test the forms** to make sure emails are being sent

**Quick Setup:**
- The free EmailJS plan is perfect for small businesses
- Setup takes about 10-15 minutes
- No backend server required - works with GitHub Pages
- Both contact form and quote form will send emails to your inbox

See `EMAILJS_SETUP.md` for complete instructions.

## License

This website template is created for Omari's Auto Repair business.

## Support

For questions or issues, please contact the website administrator.

