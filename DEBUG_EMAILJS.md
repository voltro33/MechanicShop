# Debugging EmailJS Issues

If your forms aren't sending emails, follow these steps:

## Step 1: Check Browser Console

1. Open your website in a browser
2. Press **F12** (or right-click → Inspect)
3. Go to the **Console** tab
4. Try submitting the contact form
5. Look for any error messages in red

**What to look for:**
- ✅ "EmailJS initialized successfully" - Good!
- ❌ Any red error messages - These will tell you what's wrong

## Step 2: Verify EmailJS Dashboard Settings

### Check Your Email Service
1. Go to [EmailJS Dashboard](https://dashboard.emailjs.com/admin)
2. Click **Email Services** in the left sidebar
3. Make sure your service shows as **Active** (green)
4. If it's not active, click on it and verify the connection

### Check Your Template Settings
1. Go to **Email Templates** in EmailJS dashboard
2. Click on your "Contact Form Submission" template
3. Click the **Settings** icon (gear) in the top right
4. **IMPORTANT:** Make sure "Send to Email" has your email address
5. Click **Save**

### Check Template Variables
Your template should have these variables (with double curly braces):
- `{{from_name}}`
- `{{from_email}}`
- `{{phone}}`
- `{{vehicle}}`
- `{{service}}`
- `{{message}}`

Make sure they match exactly (case-sensitive)!

## Step 3: Check EmailJS Logs

1. In EmailJS dashboard, go to **Logs** (left sidebar)
2. Try submitting a form
3. Check if any requests appear in the logs
4. If you see errors, they'll tell you what's wrong

## Step 4: Common Issues & Fixes

### Issue: "Service not found" or "Template not found"
**Fix:** Double-check your Service ID and Template ID in `emailjs-config.js` match exactly what's in your EmailJS dashboard (no extra spaces, correct case)

### Issue: "Invalid public key"
**Fix:** Make sure your Public Key in `emailjs-config.js` is correct. Get it from EmailJS Dashboard → Account → General → API Keys

### Issue: Emails not arriving
**Check:**
1. Check your spam/junk folder
2. Verify the "Send to Email" in template settings is correct
3. Check EmailJS Logs to see if emails are being sent
4. Make sure your email service is connected and active

### Issue: "Forbidden" or "Domain not allowed"
**Fix:** 
1. Go to EmailJS Dashboard → Account → General
2. Scroll to "Authorized Domains"
3. Add your website domain (e.g., `yourusername.github.io`)
4. Or set it to allow all domains (for testing)

### Issue: Template variables not working
**Fix:** Make sure in your EmailJS template, you're using the exact variable names:
- `{{from_name}}` (not `{{name}}` or `{{fromName}}`)
- `{{from_email}}` (not `{{email}}` or `{{fromEmail}}`)
- etc.

## Step 5: Test with Console Logging

The code now includes detailed console logging. When you submit the form, check the console for:
- "Sending email with params:" - Shows what data is being sent
- "Service ID:" - Shows your service ID
- "Template ID:" - Shows your template ID
- Any error messages with details

## Still Not Working?

1. **Verify all credentials** in `emailjs-config.js` one more time
2. **Check EmailJS dashboard** → Logs for any error messages
3. **Try creating a new template** from scratch in EmailJS
4. **Test with a simple template** first (just name and email) to isolate the issue
5. **Check EmailJS status page** - sometimes their service has issues

## Quick Test

Try this minimal test in the browser console (after the page loads):

```javascript
// Test if EmailJS is loaded
console.log('EmailJS loaded:', typeof emailjs !== 'undefined');

// Test if config is loaded
console.log('Config loaded:', typeof EMAILJS_CONFIG !== 'undefined');
console.log('Public Key:', EMAILJS_CONFIG.PUBLIC_KEY);
console.log('Service ID:', EMAILJS_CONFIG.SERVICE_ID);
console.log('Template ID:', EMAILJS_CONFIG.CONTACT_TEMPLATE_ID);
```

If any of these show as `undefined` or incorrect, that's your problem!

