# Complete Email Template for Contact Form

Use this complete template in your EmailJS dashboard to receive all form information.

## Template for Business Owner (Form Submission)

**Template Name:** Contact Form Submission  
**Template ID:** `template_qk7bm2g` (your current one)

### Template Settings:
- **Subject:** `New Contact Form Submission from {{from_name}}`
- **Send to Email:** Your email address (where you want to receive submissions)
- **From Name:** `{{from_name}}`
- **From Email:** `{{from_email}}`

### Template Content (Copy and paste this):

```
New contact form submission from your website:

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CONTACT INFORMATION:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Name: {{from_name}}
Email: {{from_email}}
Phone: {{phone}}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

VEHICLE INFORMATION:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Vehicle: {{vehicle}}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SERVICE REQUESTED:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Service: {{service}}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

MESSAGE:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

{{message}}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

You can reply directly to this email to respond to {{from_name}} at {{from_email}}.

This email was sent from your website contact form.
```

## Available Variables

All these variables are automatically filled in from the form:

- `{{from_name}}` - Customer's full name
- `{{from_email}}` - Customer's email address
- `{{phone}}` - Customer's phone number
- `{{vehicle}}` - Vehicle make/model/year (or "Not specified" if left blank)
- `{{service}}` - Service requested (or "Not specified" if left blank)
- `{{message}}` - Customer's message
- `{{reply_to}}` - Customer's email (for reply functionality)

## How to Update Your Template

1. Go to [EmailJS Dashboard](https://dashboard.emailjs.com/admin)
2. Click **Email Templates** in the left sidebar
3. Click on your template: **"Contact Form Submission"** (template_qk7bm2g)
4. Click **Edit**
5. Replace the content with the template above
6. Make sure the **Subject** is: `New Contact Form Submission from {{from_name}}`
7. Click **Save**

## Simpler Version (If you prefer)

If you want a simpler format, here's a cleaner version:

```
New Contact Form Submission

Name: {{from_name}}
Email: {{from_email}}
Phone: {{phone}}
Vehicle: {{vehicle}}
Service Needed: {{service}}

Message:
{{message}}

---
Reply to: {{from_email}}
Sent from your website contact form.
```

## Testing

After updating your template:
1. Save it in EmailJS dashboard
2. Submit a test form on your website
3. Check your email - you should receive all the information formatted nicely!

---

**Note:** Make sure all variable names match exactly (case-sensitive). The variables above are what the code sends, so they should all work.

