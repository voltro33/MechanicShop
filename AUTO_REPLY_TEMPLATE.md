# Auto-Reply Email Template

Copy and paste this template into your EmailJS auto-reply template.

## Template Settings

**Template Name:** Auto-Reply to Customer  
**Subject:** `Thank you for contacting Omari's Auto Repair`  
**Send to Email:** `{{to_email}}` (IMPORTANT - this sends to the customer)  
**From Name:** `Omari's Auto Repair`  
**From Email:** Your business email

## Template Content (Copy This)

```
Hi {{to_name}},

Thank you for contacting Omari's Auto Repair! We've received your message and will get back to you as soon as possible, usually within 24 hours.

Below is a copy of your submission for your records:

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

YOUR SUBMISSION:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Name: {{to_name}}
Phone: {{phone}}
Vehicle: {{vehicle}}
Service Requested: {{service}}

Your Message:
{{message}}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

We appreciate your business and look forward to helping you with your vehicle needs.

Best regards,
Omari
Omari's Auto Repair

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CONTACT INFORMATION:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Phone: (555) 123-4567
Email: info@omariautorepair.com
Address: 5023 Bowden Rd, Jacksonville FL 32246

BUSINESS HOURS:
Monday - Friday: 8:00 AM - 6:00 PM
Saturday: 9:00 AM - 4:00 PM
Sunday: Closed

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This is an automated confirmation email. Please do not reply to this message.
For questions, please call us at (555) 123-4567.
```

## Simpler Version (If you prefer)

```
Hi {{to_name}},

Thank you for contacting Omari's Auto Repair! We've received your message and will get back to you as soon as possible, usually within 24 hours.

Here's a copy of your submission:

Name: {{to_name}}
Phone: {{phone}}
Vehicle: {{vehicle}}
Service: {{service}}

Message:
{{message}}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For urgent matters, please call us at (555) 123-4567.

We appreciate your business and look forward to helping you with your vehicle needs.

Best regards,
Omari
Omari's Auto Repair

(555) 123-4567
info@omariautorepair.com

---
This is an automated confirmation email.
```

## Minimal Version (Short and sweet)

```
Hi {{to_name}},

Thank you for contacting Omari's Auto Repair! We've received your message and will respond within 24 hours.

If you need immediate assistance, please call us at (555) 123-4567.

Best regards,
Omari's Auto Repair
```

## Available Variables

- `{{to_name}}` - Customer's name (automatically filled)
- `{{to_email}}` - Customer's email (used for sending)
- `{{customer_name}}` - Alternative name variable
- `{{phone}}` - Customer's phone number
- `{{vehicle}}` - Vehicle make/model/year
- `{{service}}` - Service requested
- `{{message}}` - Customer's message

## How to Set It Up

1. Go to [EmailJS Dashboard](https://dashboard.emailjs.com/admin)
2. Click **Email Templates** → **Create New Template**
3. Name it: **"Auto-Reply to Customer"**
4. **Subject:** `Thank you for contacting Omari's Auto Repair`
5. **Send to Email:** `{{to_email}}` ← VERY IMPORTANT!
6. **From Name:** `Omari's Auto Repair`
7. **From Email:** Your business email
8. Paste one of the templates above into the **Content** area
9. Click **Save**
10. Copy the **Template ID** (looks like `template_xxxxxxx`)
11. Update `emailjs-config.js` with the new template ID

## Customization Tips

- Update the phone number, email, and address with your actual contact info
- Adjust business hours to match your schedule
- Add your website URL if you have one
- Include any special offers or promotions if desired

---

**Remember:** The "Send to Email" field MUST be set to `{{to_email}}` so it sends to the customer, not to you!

