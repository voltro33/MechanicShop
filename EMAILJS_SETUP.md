# EmailJS Setup Instructions

This guide will help you set up EmailJS so that form submissions from your website will be sent directly to your email inbox.

## Step 1: Create a Free EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Click "Sign Up" and create a free account
3. The free plan includes **200 emails per month** (perfect for most small businesses)

## Step 2: Add an Email Service

1. Once logged in, go to **Email Services** in the left sidebar
2. Click **Add New Service**
3. Choose your email provider (Gmail, Outlook, Yahoo, etc.)
4. Follow the instructions to connect your email account
5. **Copy the Service ID** - you'll need this later

## Step 3: Create Email Templates

You need to create **2 templates** - one for contact form submissions and one for quote requests.

### Template 1: Contact Form Template

1. Go to **Email Templates** in the left sidebar
2. Click **Create New Template**
3. Name it: "Contact Form Submission"
4. Set the **Subject** to: `New Contact Form Submission from {{from_name}}`
5. In the **Content** area, use this template:

```
New contact form submission from your website:

Name: {{from_name}}
Email: {{from_email}}
Phone: {{phone}}
Vehicle: {{vehicle}}
Service Needed: {{service}}

Message:
{{message}}

---
This email was sent from your website contact form.
```

6. Click **Save**
7. **Copy the Template ID** - you'll need this later

### Template 2: Quote Request Template

1. Click **Create New Template** again
2. Name it: "Quote Request"
3. Set the **Subject** to: `New Quote Request from {{from_name}}`
4. In the **Content** area, use this template:

```
New quote request from your website:

Name: {{from_name}}
Phone: {{phone}}

Requested Services:
{{services}}

Estimated Total: {{estimated_total}}

---
This email was sent from your website quote form.
```

5. Click **Save**
6. **Copy the Template ID** - you'll need this later

## Step 4: Get Your Public Key

1. Go to **Account** → **General** in the left sidebar
2. Scroll down to **API Keys**
3. Copy your **Public Key**

## Step 5: Update the Configuration File

1. Open the file `emailjs-config.js` in your project
2. Replace the placeholder values with your actual credentials:

```javascript
const EMAILJS_CONFIG = {
    PUBLIC_KEY: 'your-actual-public-key-here',
    SERVICE_ID: 'your-service-id-here',
    CONTACT_TEMPLATE_ID: 'your-contact-template-id-here',
    QUOTE_TEMPLATE_ID: 'your-quote-template-id-here'
};
```

3. Save the file

## Step 6: Update Email Address in Templates

1. Go back to **Email Templates** in EmailJS
2. For each template, click **Settings** (gear icon)
3. Under **Send to Email**, enter your email address where you want to receive the form submissions
4. Click **Save**

## Step 7: Test Your Forms

1. Open your website in a browser
2. Fill out the contact form and submit it
3. Check your email inbox - you should receive the form submission
4. Try the quote form as well to make sure both work

## Troubleshooting

### Forms aren't sending emails

1. **Check the browser console** (F12 → Console tab) for any error messages
2. **Verify your credentials** in `emailjs-config.js` are correct
3. **Check EmailJS dashboard** → **Logs** to see if emails are being sent
4. **Make sure your email service is active** in EmailJS dashboard

### Getting "Email service not configured" error

- Make sure you've updated all values in `emailjs-config.js`
- Make sure the file is saved and uploaded to your server
- Check that the script is loading correctly (check browser console)

### Emails going to spam

- This is normal for automated emails. Check your spam folder
- Consider adding your EmailJS sending address to your contacts
- For better deliverability, consider upgrading to a paid EmailJS plan

## Security Note

The `emailjs-config.js` file contains your Public Key, which is safe to expose in client-side code. However, make sure you:
- Don't share your Private Key (you won't need it for this setup)
- Set up rate limiting in EmailJS dashboard to prevent abuse
- Monitor your email usage in the EmailJS dashboard

## Need Help?

- EmailJS Documentation: [https://www.emailjs.com/docs/](https://www.emailjs.com/docs/)
- EmailJS Support: Check their help center or community forum

---

**That's it!** Your forms should now send emails directly to your inbox. 🎉

