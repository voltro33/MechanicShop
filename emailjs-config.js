const EMAILJS_CONFIG = {
    PUBLIC_KEY: 'iylCUJGCZVEAc74Co',
    SERVICE_ID: 'service_2q1p7ag',
    CONTACT_TEMPLATE_ID: 'template_6o9o9p8',
    AUTO_REPLY_TEMPLATE_ID: 'template_qk7bm2g',
    QUOTE_TEMPLATE_ID: 'YOUR_QUOTE_TEMPLATE_ID_HERE'
};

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

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initEmailJS);
} else {
    setTimeout(initEmailJS, 100);
}

setTimeout(initEmailJS, 500);

