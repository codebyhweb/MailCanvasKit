# Email Template Examples & Usage Guide

## Basic Template Variable Replacement

### Example 1: Welcome Email

**Template File:** `templates/welcome.html`

**Variables to Replace:**
```javascript
{
  "USER_NAME": "Jane Smith",
  "ACTIVATION_URL": "https://example.com/activate/abc123xyz",
  "HELP_CENTER_URL": "https://help.example.com"
}
```

**Python Example:**
```python
import re

template = open('templates/welcome.html').read()
variables = {
    "USER_NAME": "Jane Smith",
    "ACTIVATION_URL": "https://example.com/activate/abc123xyz",
    "HELP_CENTER_URL": "https://help.example.com"
}

html = template
for key, value in variables.items():
    html = re.sub(r'{{' + key + '}}', value, html)
```

---

## Example 2: Order Confirmation

**Template File:** `templates/order-confirmation.html`

**Variables to Replace:**
```javascript
{
  "USER_NAME": "John Doe",
  "ORDER_ID": "ORD-2025-001234",
  "ORDER_DATE": "December 16, 2025",
  "PRODUCT_1_NAME": "Premium Widget Bundle",
  "PRODUCT_1_QTY": "2",
  "PRODUCT_1_PRICE": "$39.99",
  "PRODUCT_2_NAME": "Service Subscription",
  "PRODUCT_2_QTY": "1",
  "PRODUCT_2_PRICE": "$99.00",
  "SUBTOTAL": "$178.98",
  "SHIPPING": "$15.00",
  "TAX": "$15.50",
  "TOTAL": "$209.48",
  "SHIP_NAME": "John Doe",
  "SHIP_ADDRESS": "123 Main Street",
  "SHIP_CITY": "New York",
  "SHIP_STATE": "NY",
  "SHIP_ZIP": "10001",
  "BILL_NAME": "John Doe",
  "BILL_ADDRESS": "123 Main Street",
  "BILL_CITY": "New York",
  "BILL_STATE": "NY",
  "BILL_ZIP": "10001",
  "TRACKING_NUMBER": "TRK1234567890",
  "TRACKING_URL": "https://tracking.example.com/TRK1234567890"
}
```

---

## Example 3: Password Reset

**Template File:** `templates/password-reset.html`

**Variables to Replace:**
```javascript
{
  "USER_NAME": "Sarah Johnson",
  "RESET_URL": "https://example.com/reset/token/abc123xyz",
  "RESET_CODE": "582936"
}
```

**Usage with Mail Service (Python + Flask-Mail):**
```python
from flask_mail import Mail, Message
import re

def send_password_reset(user_email, user_name, reset_url, reset_code):
    template = open('templates/password-reset.html').read()
    
    variables = {
        "USER_NAME": user_name,
        "RESET_URL": reset_url,
        "RESET_CODE": reset_code
    }
    
    html = template
    for key, value in variables.items():
        html = re.sub(r'{{' + key + '}}', str(value), html)
    
    msg = Message(
        subject='Reset Your Password',
        recipients=[user_email],
        html=html
    )
    mail.send(msg)
```

---

## Example 4: Invoice Email

**Template File:** `templates/invoice.html`

**Variables to Replace:**
```javascript
{
  "COMPANY_NAME": "Acme Corporation",
  "COMPANY_ADDRESS": "456 Business Ave",
  "COMPANY_CITY": "San Francisco",
  "COMPANY_STATE": "CA",
  "COMPANY_ZIP": "94105",
  "COMPANY_PHONE": "1-800-ACME-123",
  "COMPANY_EMAIL": "billing@acme.com",
  "BILL_TO_NAME": "Client Inc.",
  "BILL_TO_COMPANY": "Client Inc.",
  "BILL_TO_ADDRESS": "789 Client Street",
  "BILL_TO_CITY": "Los Angeles",
  "BILL_TO_STATE": "CA",
  "BILL_TO_ZIP": "90001",
  "BILL_TO_EMAIL": "accounting@client.com",
  "INVOICE_NUMBER": "INV-2025-0847",
  "INVOICE_DATE": "December 15, 2025",
  "DUE_DATE": "January 14, 2026",
  "PO_NUMBER": "PO-2025-5432",
  "ITEM_1_DESC": "Web Development Services (40 hours)",
  "ITEM_1_QTY": "1",
  "ITEM_1_UNIT_PRICE": "$2,000.00",
  "ITEM_1_AMOUNT": "$2,000.00",
  "ITEM_2_DESC": "UI/UX Design (20 hours)",
  "ITEM_2_QTY": "1",
  "ITEM_2_UNIT_PRICE": "$1,200.00",
  "ITEM_2_AMOUNT": "$1,200.00",
  "SUBTOTAL": "$3,200.00",
  "TAX_RATE": "8.5",
  "TAX_AMOUNT": "$272.00",
  "SHIPPING_AMOUNT": "$0.00",
  "TOTAL_DUE": "$3,472.00",
  "PAYMENT_TERMS": "Net 30 - Due upon receipt",
  "PAYMENT_METHOD": "Wire Transfer or Check",
  "NOTES": "Thank you for your business! Please include invoice number with payment."
}
```

---

## Example 5: Using JavaScript Utilities

**File:** `utilities/template-utils.js`

```javascript
// Example: Generate complete order confirmation dynamically

const utils = require('./utilities/template-utils.js');
const fs = require('fs');

// Load template
const template = fs.readFileSync('templates/order-confirmation.html', 'utf8');

// Define order data
const orderData = {
  user_name: 'Alice Johnson',
  order_id: 'ORD-2025-008899',
  order_date: new Date().toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  }),
  items: [
    { name: 'Wireless Headphones', quantity: 1, price: 129.99 },
    { name: 'Phone Case', quantity: 2, price: 19.99 }
  ],
  subtotal: 169.97,
  shipping: 10.00,
  tax: 14.40,
  total: 194.37,
  tracking_number: 'SHIP123456789'
};

// Replace basic variables
let html = utils.replaceTemplateVariables(template, {
  USER_NAME: utils.sanitizeInput(orderData.user_name),
  ORDER_ID: orderData.order_id,
  ORDER_DATE: orderData.order_date,
  SUBTOTAL: utils.formatCurrency(orderData.subtotal),
  SHIPPING: utils.formatCurrency(orderData.shipping),
  TAX: utils.formatCurrency(orderData.tax),
  TOTAL: utils.formatCurrency(orderData.total),
  TRACKING_NUMBER: orderData.tracking_number
});

// Generate order summary table
html = html.replace(
  '{{ORDER_SUMMARY}}',
  utils.generateOrderSummary({
    items: orderData.items,
    subtotal: orderData.subtotal,
    shipping: orderData.shipping,
    tax: orderData.tax,
    total: orderData.total
  })
);

console.log('Order confirmation email generated!');
console.log('Email length:', html.length, 'characters');
```

---

## Integrating with Email Services

### SendGrid (Node.js)
```javascript
const sgMail = require('@sendgrid/mail');
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

const template = require('fs').readFileSync('templates/welcome.html', 'utf8');

const html = template
  .replace('{{USER_NAME}}', 'John Doe')
  .replace('{{ACTIVATION_URL}}', 'https://example.com/activate/123');

const msg = {
  to: 'john@example.com',
  from: 'noreply@example.com',
  subject: 'Welcome to Our Platform',
  html: html,
};

sgMail.send(msg);
```

### Mailgun (Python)
```python
import requests
import re

template = open('templates/order-confirmation.html').read()

def prepare_email(variables):
    html = template
    for key, value in variables.items():
        html = re.sub(r'{{' + key + '}}', str(value), html)
    return html

variables = {
    'USER_NAME': 'Jane Smith',
    'ORDER_ID': 'ORD-2025-001',
    'TOTAL': '$99.99'
}

html_body = prepare_email(variables)

return requests.post(
    "https://api.mailgun.net/v3/your-domain.com/messages",
    auth=("api", "key-xxxxx"),
    data={
        "from": "noreply@example.com",
        "to": "jane@example.com",
        "subject": "Order Confirmation",
        "html": html_body
    }
)
```

### AWS SES (Python)
```python
import boto3
import re

client = boto3.client('ses', region_name='us-east-1')
template = open('templates/welcome.html').read()

def send_template_email(recipient, variables):
    html = template
    for key, value in variables.items():
        html = re.sub(r'{{' + key + '}}', str(value), html)
    
    response = client.send_email(
        Source='noreply@example.com',
        Destination={'ToAddresses': [recipient]},
        Message={
            'Subject': {'Data': 'Welcome to Our Service'},
            'Body': {'Html': {'Data': html}}
        }
    )
    return response

variables = {
    'USER_NAME': 'Alex Brown',
    'ACTIVATION_URL': 'https://example.com/verify/token123'
}

send_template_email('alex@example.com', variables)
```

---

## Testing Emails

### Using Mailtrap (Testing Service)
```javascript
const nodemailer = require('nodemailer');
const fs = require('fs');

const transporter = nodemailer.createTransport({
  host: 'smtp.mailtrap.io',
  port: 465,
  secure: true,
  auth: {
    user: process.env.MAILTRAP_USER,
    pass: process.env.MAILTRAP_PASS
  }
});

const template = fs.readFileSync('templates/welcome.html', 'utf8');
const html = template.replace('{{USER_NAME}}', 'Test User');

const mailOptions = {
  from: 'noreply@example.com',
  to: 'test@example.com',
  subject: 'Welcome!',
  html: html
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) console.log(error);
  else console.log('Email sent: ' + info.response);
});
```

---

## Tips & Tricks

1. **Always sanitize user input** before inserting into templates
2. **Test with multiple email clients** (Gmail, Outlook, Apple Mail, etc.)
3. **Keep file sizes under 100KB** for optimal email delivery
4. **Use web-safe fonts** for better compatibility
5. **Compress images** before embedding or linking
6. **Include text versions** alongside HTML versions
7. **Test links** before sending
8. **Monitor email analytics** and adjust designs based on user behavior

---

Happy templating! 🎉
