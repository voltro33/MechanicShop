// EmailJS Configuration
// IMPORTANT: Replace these values with your own EmailJS credentials
// Get them from https://www.emailjs.com/
// See EMAILJS_SETUP.md for detailed setup instructions

const EMAILJS_CONFIG = {
    // Your EmailJS Public Key (found in Account > API Keys)
    PUBLIC_KEY: 'iylCUJGCZVEAc74Co',
    
    // Your EmailJS Service ID (found in Email Services)
    SERVICE_ID: 'service_2q1p7ag',
    
    // Your EmailJS Template ID for Contact Form (found in Email Templates)
    CONTACT_TEMPLATE_ID: 'template_6o9o9p8',
    
    // Your EmailJS Template ID for Auto-Reply to Customer (found in Email Templates)
    AUTO_REPLY_TEMPLATE_ID: 'template_qk7bm2g',
    
    // Your EmailJS Template ID for Quote Form (found in Email Templates)
    QUOTE_TEMPLATE_ID: 'YOUR_QUOTE_TEMPLATE_ID_HERE'
};

// Initialize EmailJS - wait for both the SDK and DOM to be ready
function initEmailJS() {
    if (typeof emailjs !== 'undefined' && EMAILJS_CONFIG.PUBLIC_KEY && EMAILJS_CONFIG.PUBLIC_KEY !== 'YOUR_PUBLIC_KEY_HERE') {
        try {
            emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
            console.log('EmailJS initialized successfully');
        } catch (error) {
            console.error('Error initializing EmailJS:', error);
        }
    } else {
        console.warn('EmailJS SDK not loaded or Public Key not configured');
    }
}

// Try to initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initEmailJS);
} else {
    // DOM is already ready, but wait a bit for EmailJS SDK to load
    setTimeout(initEmailJS, 100);
}

// Also try after a short delay in case SDK loads after DOM
setTimeout(initEmailJS, 500);

