# Setting Up Auto-Reply Email

This guide will help you set up an auto-reply email that gets sent to customers when they submit the contact form, while you also receive an email with their submission details.

## How It Works

When someone submits the contact form:
1. **You receive an email** with all the form details (name, email, phone, message, etc.)
2. **Customer receives an auto-reply** confirming their message was received

## Step 1: Create Auto-Reply Template in EmailJS

1. Go to [EmailJS Dashboard](https://dashboard.emailjs.com/admin)
2. Click **Email Templates** in the left sidebar
3. Click **Create New Template**
4. Name it: **"Auto-Reply to Customer"** or **"Contact Form Auto-Reply"**

## Step 2: Configure Auto-Reply Template

### Template Settings:
1. Click the **Settings** icon (⚙️) in the top right
2. **Subject:** `Thank you for contacting Omari's Auto Repair`
3. **Send to Email:** Leave this empty (we'll send to the customer's email dynamically)
4. **From Name:** `Omari's Auto Repair`
5. **From Email:** Your business email (or the email connected to your EmailJS service)
6. Click **Save**

### Template Content:
Use this template (or customize it):

```
Hi {{to_name}},

Thank you for contacting Omari's Auto Repair! We've received your message and will get back to you as soon as possible, usually within 24 hours.

We appreciate your business and look forward to helping you with your vehicle needs.

Best regards,
Omari's Auto Repair

---
This is an automated confirmation email. Please do not reply to this message.
```

**Important Template Variables:**
- `{{to_name}}` - Customer's name
- `{{to_email}}` - Customer's email (for sending)
- `{{customer_name}}` - Alternative name variable

## Step 3: Get Your Auto-Reply Template ID

1. After creating and saving the template
2. Look at the template URL or template list
3. Copy the **Template ID** (it looks like `template_xxxxxxx`)

## Step 4: Update Your Configuration

1. Open `emailjs-config.js` in your project
2. Find the line: `AUTO_REPLY_TEMPLATE_ID: 'YOUR_AUTO_REPLY_TEMPLATE_ID_HERE'`
3. Replace it with your actual template ID:

```javascript
AUTO_REPLY_TEMPLATE_ID: 'template_xxxxxxx'  // Your actual template ID
```

4. Save the file

## Step 5: Configure Template to Send to Customer

**IMPORTANT:** The auto-reply template needs to send to the customer's email, not yours.

In EmailJS, there are two ways to do this:

### Option A: Use Dynamic Recipient (Recommended)
1. In your auto-reply template settings
2. Under **Send to Email**, use: `{{to_email}}`
3. This will send to the customer's email address

### Option B: Set in Template Content
If Option A doesn't work, you can add it in the template content itself, but Option A is preferred.

## Step 6: Test It

1. Refresh your website
2. Submit the contact form with a test email
3. Check:
   - **Your inbox** - Should receive the form submission
   - **Customer's inbox** (test email) - Should receive the auto-reply

## Customizing the Auto-Reply

You can customize the auto-reply message to include:
- Business hours
- Phone number
- Address
- Expected response time
- Any other information you want customers to know

Example with more details:

```
Hi {{to_name}},

Thank you for contacting Omari's Auto Repair! We've received your message and will get back to you as soon as possible.

Our business hours:
- Monday - Friday: 8:00 AM - 6:00 PM
- Saturday: 9:00 AM - 4:00 PM
- Sunday: Closed

For urgent matters, please call us at (555) 123-4567.

We appreciate your business and look forward to helping you with your vehicle needs.

Best regards,
Omari
Omari's Auto Repair
(555) 123-4567
```

## Troubleshooting

### Auto-reply not sending
- Make sure `AUTO_REPLY_TEMPLATE_ID` is set in `emailjs-config.js`
- Verify the template ID is correct
- Check that "Send to Email" in template settings uses `{{to_email}}`
- Check EmailJS Logs for errors

### Auto-reply going to wrong email
- Make sure "Send to Email" in template settings is set to `{{to_email}}`
- Verify the template variables match what's in the code

### Both emails not sending
- Check that both templates have recipient emails configured
- Verify both template IDs are correct
- Check EmailJS Logs for specific errors

## Current Setup

- **Owner Email Template:** `template_qk7bm2g` (sends to you with form details)
- **Auto-Reply Template:** Set this up following the steps above

Once you've created the auto-reply template and added its ID to the config file, both emails will be sent automatically! 🎉

