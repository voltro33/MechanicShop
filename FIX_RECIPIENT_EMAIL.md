# Fix: "The recipients address is empty" Error

## The Problem
You're getting this error: `The recipients address is empty`

This means your EmailJS template doesn't have a recipient email address configured.

## The Solution (2 Options)

### Option 1: Set Recipient Email in Template Settings (RECOMMENDED)

1. Go to [EmailJS Dashboard](https://dashboard.emailjs.com/admin)
2. Click **Email Templates** in the left sidebar
3. Click on your template: **"Contact Form Submission"** (template_qk7bm2g)
4. Click the **Settings** icon (⚙️ gear icon) in the top right corner
5. Look for **"Send to Email"** field
6. **Enter your email address** where you want to receive the form submissions
   - Example: `yourname@gmail.com` or `info@yourbusiness.com`
7. Click **Save**

### Option 2: Add Recipient Email to Template Content

If Option 1 doesn't work, you can also add it directly in the template:

1. In your EmailJS template, click **Edit**
2. In the template content, add this at the top (before any other content):
   ```
   To: your-email@example.com
   ```
3. Or use the template variable if you want it dynamic:
   ```
   To: {{to_email}}
   ```
4. Make sure "Send to Email" in settings is also set

## Quick Fix Steps (Visual Guide)

```
EmailJS Dashboard
  → Email Templates (left sidebar)
    → Click on "Contact Form Submission"
      → Click ⚙️ Settings (top right)
        → Find "Send to Email" field
          → Type your email address
            → Click Save
```

## After Fixing

1. **Save your changes** in EmailJS dashboard
2. **Refresh your website** (or clear cache: Ctrl+F5)
3. **Try submitting the form again**
4. **Check your email inbox** (and spam folder)

## Verify It's Fixed

After setting the recipient email:
- The error should disappear
- You should see "Email sent successfully!" in the browser console
- You should receive an email in your inbox

## Still Having Issues?

If you still get the error after setting the recipient email:
1. Make sure you clicked **Save** in the template settings
2. Try refreshing the page (Ctrl+F5 or Cmd+Shift+R)
3. Check that your email address is valid (no typos)
4. Verify the template is active in EmailJS dashboard

---

**That's it!** Once you set the recipient email in the template settings, your forms should start working. 🎉

