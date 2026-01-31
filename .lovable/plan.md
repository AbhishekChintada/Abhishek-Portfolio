

# EmailJS Integration Plan

## Overview
Integrate EmailJS with the existing contact form so that when visitors submit the form, you receive the details directly in your Gmail account.

## Your EmailJS Credentials
- **Public Key:** 3gZRwDnYvBCzpsvpm
- **Template ID:** template_3dyb0sp
- **Service ID:** service_dz0w38w

## Implementation Steps

### Step 1: Install EmailJS Package
Add the `@emailjs/browser` package to the project dependencies.

### Step 2: Update ContactSection.tsx
Modify the contact form component to:

1. **Import EmailJS** - Add the EmailJS browser SDK import
2. **Initialize EmailJS** - Set up EmailJS with your public key when the component loads
3. **Update form submission** - Replace the simulated submission with actual EmailJS `send()` function call
4. **Handle responses** - Show success/error toast messages based on the API response

### Technical Details

The EmailJS `send()` function will be called with:
- **Service ID:** `service_dz0w38w`
- **Template ID:** `template_3dyb0sp`
- **Template parameters:** The form data (name, email, message)
- **Public Key:** `3gZRwDnYvBCzpsvpm`

The existing toast notifications will be used to show:
- Success message when email is sent
- Error message if something goes wrong

### Important Note About Your EmailJS Template
Make sure your EmailJS template (template_3dyb0sp) uses these variable names to match the form fields:
- `{{from_name}}` - Sender's name
- `{{from_email}}` - Sender's email  
- `{{message}}` - The message content

If your template uses different variable names, let me know and I'll adjust the code accordingly.

## Files to Change
| File | Change |
|------|--------|
| `package.json` | Add `@emailjs/browser` dependency |
| `src/components/ContactSection.tsx` | Integrate EmailJS SDK and update form submission |

## Result
After implementation, every form submission will send an email to your Gmail account with the visitor's name, email, and message.

