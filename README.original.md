# MailCanvasKit - Reusable HTML Email Templates

A professional, responsive, and ready-to-use HTML email template kit with **35 premium templates**. Includes multiple template variations with modern design patterns and best practices for email marketing. All templates feature a unified blue/white color scheme and PIXELFORGE STUDIO branding.

## 📁 Project Structure

```
MailCanvasKit/
├── templates/              # Email template files (35 templates)
│   ├── base.html          # Base template with structure
│   ├── welcome.html       # Welcome/onboarding email
│   ├── password-reset.html # Password reset email
│   ├── order-confirmation.html # Order confirmation email
│   ├── invoice.html       # Invoice/billing email
│   ├── newsletter.html    # Monthly newsletter email
│   ├── cart-abandonment.html # Cart recovery email
│   ├── promotional.html   # Promotional campaign email
│   ├── feedback-request.html # Customer feedback survey
│   ├── event-invitation.html # Event invitation email
│   ├── team-invitation.html # Team member invitation
│   ├── payment-received.html # Payment confirmation email
│   ├── account-update.html # Account update confirmation
│   ├── product-launch.html # Product launch announcement
│   ├── subscription-renewal.html # Subscription renewal reminder
│   ├── discount-code.html # Special discount code email
│   ├── review-request.html # Product review request
│   ├── order-shipped.html # Order shipment notification
│   ├── community-welcome.html # Community onboarding
│   ├── system-notification.html # System alerts and notifications
│   ├── feature-announcement.html # New feature announcement
│   ├── refund-processed.html # Refund confirmation
│   ├── appointment-reminder.html # Appointment reminders
│   ├── usage-report.html  # Usage analytics report
│   ├── webinar-invitation.html # Webinar registration invite
│   ├── two-factor-auth.html # Two-factor authentication code
│   ├── contest-winner.html # Contest/competition winner notification
│   ├── account-closed.html # Account closure confirmation
│   ├── billing-issue-alert.html # Payment/billing issues
│   ├── shipment-delivered.html # Package delivery confirmation
│   ├── monthly-summary.html # Monthly activity summary
│   ├── course-completion.html # Course completion certificate
│   └── limited-time-offer.html # Urgent limited-time promotion
├── assets/
│   ├── css/
│   │   ├── utilities.css  # Utility classes and helpers
│   │   └── theme.css      # Theme colors and variables
│   └── images/            # Image assets directory
└── utilities/
    └── template-utils.js  # JavaScript helper functions
```

## 🎨 Templates Included

### 1. **Base Template** (`base.html`)
A foundational template with:
- Professional header with gradient background
- Customizable content area
- Responsive footer with social links
- Built-in styling with mobile responsiveness
- Template variables for easy personalization

**Template Variables:**
- `{{TITLE}}` - Page title
- `{{HEADER_TITLE}}` - Main header text
- `{{HEADER_SUBTITLE}}` - Header subtitle
- `{{CONTENT}}` - Main content placeholder
- `{{UNSUBSCRIBE_URL}}` - Unsubscribe link
- `{{PREFERENCE_CENTER_URL}}` - Preference center link

### 2. **Welcome Email** (`welcome.html`)
Perfect for new user onboarding with:
- Welcoming message
- Feature checklist
- Call-to-action button
- Help resources

**Template Variables:**
- `{{USER_NAME}}` - Recipient name
- `{{ACTIVATION_URL}}` - Account activation link
- `{{HELP_CENTER_URL}}` - Help center link

### 3. **Password Reset** (`password-reset.html`)
Secure password reset email with:
- Warning/security messaging
- Reset link with fallback code
- Time limit notification
- Security tips

**Template Variables:**
- `{{USER_NAME}}` - Recipient name
- `{{RESET_URL}}` - Password reset link
- `{{RESET_CODE}}` - Backup reset code
- `{{SECURITY_EMAIL}}` - Security contact email

### 4. **Order Confirmation** (`order-confirmation.html`)
Complete order details with:
- Order ID and date
- Itemized product list
- Order summary with totals
- Shipping and billing addresses
- Tracking information

**Template Variables:**
- `{{USER_NAME}}` - Customer name
- `{{ORDER_ID}}` - Unique order identifier
- `{{ORDER_DATE}}` - Order date
- `{{PRODUCT_X_NAME}}` - Product name (X = 1, 2, 3...)
- `{{PRODUCT_X_QTY}}` - Product quantity
- `{{PRODUCT_X_PRICE}}` - Product price
- `{{SUBTOTAL}}`, `{{SHIPPING}}`, `{{TAX}}`, `{{TOTAL}}` - Totals
- `{{SHIP_*}}` - Shipping address fields
- `{{BILL_*}}` - Billing address fields
- `{{TRACKING_NUMBER}}` - Tracking number
- `{{TRACKING_URL}}` - Tracking link

### 5. **Invoice Email** (`invoice.html`)
Professional invoice template with:
- Company header information
- Bill-to details
- Invoice metadata (number, dates, PO number)
- Itemized line items
- Tax calculations
- Payment terms and notes

**Template Variables:**
- `{{COMPANY_*}}` - Company information
- `{{BILL_TO_*}}` - Customer details
- `{{INVOICE_NUMBER}}` - Invoice ID
- `{{INVOICE_DATE}}` - Issue date
- `{{DUE_DATE}}` - Payment due date
- `{{ITEM_X_*}}` - Line item details
- `{{SUBTOTAL}}`, `{{TAX_AMOUNT}}`, `{{SHIPPING_AMOUNT}}`, `{{TOTAL_DUE}}` - Amounts
- `{{PAYMENT_TERMS}}` - Payment conditions
- `{{NOTES}}` - Additional notes

### 6. **Newsletter Email** (`newsletter.html`)
Engaging monthly newsletter template with:
- Featured section highlight
- Multiple article cards with categories
- Article excerpts and read-more links
- Quick updates section
- Category badges for content organization

**Template Variables:**
- `{{NEWSLETTER_NAME}}` - Publication name
- `{{MONTH_YEAR}}` - Edition info
- `{{ARTICLE_X_CATEGORY}}` - Article category badge
- `{{ARTICLE_X_TITLE}}` - Article headline
- `{{ARTICLE_X_EXCERPT}}` - Article preview text
- `{{ARTICLE_X_URL}}` - Article link
- `{{FEATURED_TITLE}}`, `{{FEATURED_DESCRIPTION}}`, `{{FEATURED_URL}}` - Highlight section
- `{{UPDATE_X}}` - Quick update items

### 7. **Cart Abandonment Email** (`cart-abandonment.html`)
Recovery email to bring customers back with:
- Abandoned cart items display
- Estimated total cost
- Exclusive discount offer
- Time-sensitive messaging
- Multiple action buttons

**Template Variables:**
- `{{USER_NAME}}` - Customer name
- `{{CART_ITEMS_HTML}}` - Generated cart items HTML
- `{{CART_TOTAL}}` - Cart total price
- `{{RESERVATION_HOURS}}` - Item reservation time
- `{{DISCOUNT_PERCENT}}` - Discount percentage
- `{{PROMO_CODE}}` - Promotional code
- `{{PROMO_EXPIRY}}` - Code expiration date
- `{{CART_URL}}` - Link to cart
- `{{SUPPORT_EMAIL}}` - Support contact

### 8. **Promotional Campaign Email** (`promotional.html`)
High-impact promotional template with:
- Eye-catching header and discount badge
- Product grid showcase
- Benefits/features list
- Promo code section
- Time-limited offer messaging
- Multiple CTAs

**Template Variables:**
- `{{CAMPAIGN_TITLE}}` - Campaign name
- `{{CAMPAIGN_SUBTITLE}}` - Campaign tagline
- `{{PROMO_HEADLINE}}` - Promotional headline
- `{{DISCOUNT_TEXT}}` - Discount display text
- `{{HOURS_REMAINING}}` - Urgency countdown
- `{{PRODUCT_X_NAME}}`, `{{PRODUCT_X_PRICE}}` - Featured products
- `{{BENEFIT_X}}` - Key benefits
- `{{PROMO_CODE}}` - Discount code
- `{{OFFER_TERMS}}` - Offer conditions

### 9. **Feedback Request Email** (`feedback-request.html`)
Customer satisfaction survey template with:
- Star rating options
- Survey link with multiple CTAs
- Customer testimonials
- Incentive messaging
- Privacy assurance

**Template Variables:**
- `{{USER_NAME}}` - Customer name
- `{{PRODUCT_NAME}}` - Product/service name
- `{{FEEDBACK_X_URL}}` - Rating-specific links
- `{{FEEDBACK_SURVEY_URL}}` - Full survey link
- `{{TESTIMONIAL_X_TEXT}}`, `{{TESTIMONIAL_X_AUTHOR}}` - Sample testimonials
- `{{PRIZE_DESCRIPTION}}` - Incentive details

### 10. **Event Invitation Email** (`event-invitation.html`)
Professional event invite with:
- Prominent event details section
- Date, time, location, and admission info
- Event agenda with timing
- Featured speakers showcase
- RSVP buttons (yes/no)
- Importance callout box

**Template Variables:**
- `{{USER_NAME}}` - Attendee name
- `{{EVENT_NAME}}` - Event title
- `{{EVENT_DATE}}` - Event date
- `{{EVENT_TIME}}` - Start time
- `{{EVENT_TIMEZONE}}` - Time zone
- `{{EVENT_LOCATION}}` - Venue name
- `{{EVENT_ADDRESS}}` - Full address
- `{{ADMISSION_TYPE}}` - Free/Paid/VIP
- `{{EVENT_DESCRIPTION}}` - Event overview
- `{{AGENDA_X_TIME}}`, `{{AGENDA_X_TITLE}}`, `{{AGENDA_X_DESC}}` - Agenda items
- `{{SPEAKER_X_NAME}}`, `{{SPEAKER_X_TITLE}}` - Speaker info
- `{{RSVP_YES_URL}}`, `{{RSVP_NO_URL}}` - RSVP links
- `{{IMPORTANT_INFO}}` - Key details
- `{{EVENT_EMAIL}}` - Event contact

### 11. **Team Invitation Email** (`team-invitation.html`)
Team collaboration invite with:
- Team details and size
- Role assignment and badge
- Permissions checklist
- Acceptance link
- Invitation expiration info
- Direct contact for questions

**Template Variables:**
- `{{USER_NAME}}` - Invited person name
- `{{INVITER_NAME}}` - Person sending invite
- `{{TEAM_NAME}}` - Team name
- `{{TEAM_SIZE}}` - Number of team members
- `{{WORKSPACE_NAME}}` - Workspace name
- `{{ROLE_NAME}}` - Job title/role
- `{{PERMISSION_X}}` - Permissions list items
- `{{ACCEPTANCE_URL}}` - Accept link
- `{{EXPIRATION_DAYS}}` - Days before expiration
- `{{INVITER_EMAIL}}` - Inviter contact

### 12. **Payment Received Email** (`payment-received.html`)
Payment confirmation template with:
- Success banner with amount
- Transaction details table
- Receipt and invoice download buttons
- Next steps information
- Support contact

**Template Variables:**
- `{{USER_NAME}}` - Payer name
- `{{AMOUNT}}` - Payment amount
- `{{TRANSACTION_ID}}` - Transaction reference
- `{{PAYMENT_DATE_TIME}}` - Payment timestamp
- `{{PAYMENT_METHOD}}` - Payment type
- `{{PAYMENT_DESCRIPTION}}` - What was paid for
- `{{RECEIPT_URL}}` - Receipt download link
- `{{INVOICE_URL}}` - Invoice download link
- `{{NEXT_STEPS}}` - What happens next
- `{{SUPPORT_EMAIL}}` - Support contact

### 13. **Account Update Email** (`account-update.html`)
Account change confirmation with:
- Change details list
- Security warnings if needed
- Account settings and password reset buttons
- Security tips and best practices
- IP address and timestamp

**Template Variables:**
- `{{USER_NAME}}` - Account holder name
- `{{CHANGE_1_OLD}}`, `{{CHANGE_1_NEW}}` - Email change
- `{{CHANGE_X_DESCRIPTION}}` - Other changes
- `{{CHANGE_DATE_TIME}}` - When change occurred
- `{{USER_IP}}` - IP address that made change
- `{{ACCOUNT_SETTINGS_URL}}` - Settings link
- `{{RESET_PASSWORD_URL}}` - Password reset link

### 14. **Product Launch Email** (`product-launch.html`)
Product announcement template with:
- Eye-catching launch header
- Feature grid (4 features)
- Early adopter special offer
- Launch timeline with dates
- Demo and explore CTAs
- Benefits messaging

**Template Variables:**
- `{{USER_NAME}}` - Recipient name
- `{{PRODUCT_NAME}}` - New product name
- `{{PRODUCT_CATEGORY}}` - Product category
- `{{FEATURE_X_NAME}}`, `{{FEATURE_X_DESC}}` - Feature details
- `{{EARLY_BIRD_DISCOUNT}}` - Discount percentage
- `{{EARLY_BIRD_DURATION}}` - How long offer lasts
- `{{TIMELINE_X_DATE}}`, `{{TIMELINE_X_EVENT}}` - Timeline events
- `{{PRODUCT_URL}}`, `{{DEMO_URL}}` - CTA links
- `{{SUPPORT_EMAIL}}` - Questions contact

### 15. **Subscription Renewal Email** (`subscription-renewal.html`)
Renewal reminder template with:
- Subscription expiration date
- Current plan details
- Benefits reminder list
- Pricing options (2 plans)
- Payment method info
- Renewal urgency messaging

**Template Variables:**
- `{{USER_NAME}}` - Subscriber name
- `{{SUBSCRIPTION_NAME}}` - Service name
- `{{EXPIRATION_DATE}}` - Renewal deadline
- `{{CURRENT_PLAN}}` - Current subscription level
- `{{DAYS_REMAINING}}` - Days until expiration
- `{{BENEFIT_X}}` - Benefit items
- `{{PLAN_X_NAME}}`, `{{PLAN_X_PRICE}}`, `{{PLAN_X_PERIOD}}` - Pricing options
- `{{RENEWAL_URL}}` - Renewal link
- `{{PAYMENT_METHOD}}` - Payment method on file

### 16. **Special Discount Code Email** (`discount-code.html`)
Exclusive discount offer template with:
- Eye-catching discount percentage
- Code display with copy functionality
- Discount details and restrictions
- Expiration countdown
- Minimum purchase requirement
- Terms and conditions section

**Template Variables:**
- `{{USER_NAME}}` - Customer name
- `{{DISCOUNT_PERCENTAGE}}` - Discount amount
- `{{DISCOUNT_CODE}}` - Code to use
- `{{OFFER_DURATION}}` - Days code is valid
- `{{EXPIRATION_DATE}}` - Exact expiration date
- `{{MINIMUM_PURCHASE}}` - Minimum purchase requirement
- `{{DISCOUNT_TYPE}}` - Percentage/Fixed/Free Shipping
- `{{APPLICABLE_CATEGORY}}` - What the discount applies to
- `{{OFFER_DESCRIPTION}}` - Full offer details
- `{{TERMS_CONDITIONS}}` - Legal terms
- `{{SHOP_URL}}` - Shopping link
- `{{UNSUBSCRIBE_URL}}` - Unsubscribe link

### 17. **Review Request Email** (`review-request.html`)
Product review invitation with:
- Product details showcase
- Star rating interface
- Incentive messaging
- Benefits of leaving review
- Customer testimonials
- Easy review submission

**Template Variables:**
- `{{USER_NAME}}` - Customer name
- `{{PRODUCT_NAME}}` - Product being reviewed
- `{{PRODUCT_DESCRIPTION}}` - Product details
- `{{ORDER_NUMBER}}` - Purchase reference
- `{{PURCHASE_DATE}}` - When purchased
- `{{REWARD_POINTS}}` - Points for review
- `{{REWARD_BENEFIT}}` - Additional reward
- `{{REVIEW_URL}}` - Review submission link
- `{{TESTIMONIAL_TEXT}}` - Sample review
- `{{TESTIMONIAL_AUTHOR}}` - Review author
- `{{UNSUBSCRIBE_URL}}` - Unsubscribe link

### 18. **Order Shipped Email** (`order-shipped.html`)
Shipping notification with:
- Order status tracker (4-step timeline)
- Tracking number and carrier info
- Estimated delivery date
- Shipping address confirmation
- Shipping notes and updates
- Track package CTA

**Template Variables:**
- `{{USER_NAME}}` - Customer name
- `{{ORDER_NUMBER}}` - Order reference
- `{{CONFIRMATION_DATE}}` - When confirmed
- `{{PROCESSING_DATE}}` - Processing completion date
- `{{SHIPPED_DATE}}` - Actual ship date
- `{{ESTIMATED_DELIVERY}}` - ETA
- `{{TRACKING_NUMBER}}` - Tracking code
- `{{SHIPPING_CARRIER}}` - Carrier name (FedEx, UPS, etc)
- `{{DELIVERY_DATE}}` - Expected delivery date
- `{{DELIVERY_WINDOW}}` - Delivery timeframe
- `{{TRACKING_URL}}` - Track package link
- `{{SHIPPING_ADDRESS}}`, `{{SHIPPING_CITY}}`, `{{SHIPPING_STATE}}`, `{{SHIPPING_ZIP}}` - Delivery location
- `{{SHIPPING_NOTES}}` - Additional shipping info

### 19. **Community Welcome Email** (`community-welcome.html`)
New member community introduction with:
- Feature grid (4 welcome features)
- What you can do list
- Profile completion CTA
- Quick links section
- Getting started resources
- Support availability info

**Template Variables:**
- `{{USER_NAME}}` - New member name
- `{{GETTING_STARTED_URL}}` - Profile setup link
- `{{DASHBOARD_URL}}` - Dashboard link
- `{{HELP_CENTER_URL}}` - Help resources
- `{{COMMUNITY_URL}}` - Community forum
- `{{SETTINGS_URL}}` - Account settings
- `{{WELCOME_MESSAGE}}` - Custom welcome text
- `{{SUPPORT_HOURS}}` - Support availability
- `{{SUPPORT_EMAIL}}` - Support contact
- `{{HELP_CENTER_LINK}}` - Help center link
- `{{UNSUBSCRIBE_URL}}` - Unsubscribe link

### 20. **System Notification Email** (`system-notification.html`)
Flexible system alert template with:
- Notification type badge
- Alert title and description
- Optional details table
- Action required section
- Primary and secondary CTAs
- Timestamp and preferences

**Template Variables:**
- `{{USER_NAME}}` - Recipient name
- `{{NOTIFICATION_TITLE}}` - Alert headline
- `{{NOTIFICATION_TYPE}}` - Type badge (Info, Warning, Alert, etc)
- `{{NOTIFICATION_MESSAGE}}` - Main message
- `{{ALERT_TITLE}}` - Alert box headline
- `{{ALERT_DESCRIPTION}}` - Detailed description
- `{{SHOW_DETAILS}}` - Boolean for details table
- `{{DETAIL_LABEL}}`, `{{DETAIL_VALUE}}` - Detail rows
- `{{ACTION_REQUIRED}}` - Boolean for action needed
- `{{ACTION_REQUIRED_MESSAGE}}` - Action details
- `{{PRIMARY_CTA_URL}}`, `{{PRIMARY_CTA_TEXT}}` - Main button
- `{{SECONDARY_CTA_URL}}`, `{{SECONDARY_CTA_TEXT}}` - Secondary button
- `{{TIMESTAMP}}`, `{{TIMEZONE}}` - When sent
- `{{NOTIFICATION_PREFERENCES_URL}}` - Manage preferences
- `{{UNSUBSCRIBE_URL}}` - Unsubscribe link

### 21. **Feature Announcement Email** (`feature-announcement.html`)
New feature launch announcement with:
- Eye-catching feature hero section
- Feature highlights grid (4 items)
- Benefits and improvements list
- Availability and release date info
- Try now CTA
- Demo video section

**Template Variables:**
- `{{USER_NAME}}` - Customer name
- `{{FEATURE_NAME}}` - Feature title
- `{{FEATURE_PURPOSE}}` - What it does
- `{{FEATURE_EMOJI}}` - Visual icon
- `{{FEATURE_TAGLINE}}` - Short description
- `{{HIGHLIGHT_ICON}}`, `{{HIGHLIGHT_TITLE}}`, `{{HIGHLIGHT_DESC}}` - Feature highlights
- `{{BENEFIT_1}}`, `{{BENEFIT_2}}`, `{{BENEFIT_3}}`, `{{BENEFIT_4}}` - Benefits list
- `{{FEATURE_DESCRIPTION}}` - Full feature details
- `{{RELEASE_DATE}}` - When available
- `{{AVAILABILITY_INFO}}` - Who has access
- `{{FEATURE_URL}}` - Try feature link
- `{{ADDITIONAL_INFO}}` - Extra details
- `{{HELP_URL}}`, `{{SUPPORT_URL}}` - Help resources
- `{{UNSUBSCRIBE_URL}}` - Unsubscribe link

### 22. **Refund Processed Email** (`refund-processed.html`)
Refund confirmation with:
- Success status badge
- Refund amount display
- Complete refund details table
- Processing timeline
- When money will appear
- Support contact info

**Template Variables:**
- `{{USER_NAME}}` - Customer name
- `{{REFUND_AMOUNT}}` - Refund total
- `{{ORDER_NUMBER}}` - Original order reference
- `{{REFUND_REASON}}` - Why refunded
- `{{PROCESSED_DATE}}` - When processed
- `{{REFUND_REFERENCE}}` - Reference number
- `{{REFUND_METHOD}}` - How refunded (original card, etc)
- `{{APPROVED_DATE}}` - Approval date
- `{{EXPECTED_DATE}}` - Expected arrival date
- `{{REFUND_TIMELINE_INFO}}` - Timeline details
- `{{REFUND_MESSAGE}}` - Custom message
- `{{ORDER_HISTORY_URL}}` - Order details link
- `{{SUPPORT_EMAIL}}` - Support contact
- `{{UNSUBSCRIBE_URL}}` - Unsubscribe link

### 23. **Appointment Reminder Email** (`appointment-reminder.html`)
Appointment confirmation and reminder with:
- Countdown to appointment
- Complete appointment details card
- Provider and location information
- Preparation tips section
- Reschedule and confirm buttons
- Contact information

**Template Variables:**
- `{{USER_NAME}}` - Appointment holder
- `{{TIME_UNTIL_APPOINTMENT}}` - Countdown (e.g., "2 days")
- `{{APPOINTMENT_DATE}}` - Date of appointment
- `{{APPOINTMENT_TIME}}` - Start time
- `{{PROVIDER_NAME}}` - Provider/staff name
- `{{LOCATION_NAME}}` - Venue name
- `{{APPOINTMENT_TYPE}}` - Type of appointment
- `{{LOCATION_ADDRESS}}`, `{{LOCATION_CITY}}`, `{{LOCATION_STATE}}`, `{{LOCATION_ZIP}}` - Address
- `{{PROVIDER_PHONE}}` - Contact number
- `{{PREPARATION_1}}`, `{{PREPARATION_2}}`, `{{PREPARATION_3}}` - What to prepare
- `{{RESCHEDULE_URL}}` - Reschedule link
- `{{CONFIRM_URL}}` - Confirmation link
- `{{UNSUBSCRIBE_URL}}` - Unsubscribe link

### 24. **Usage Report Email** (`usage-report.html`)
Monthly/periodic usage summary with:
- Key metrics grid (4 stats)
- Detailed breakdown table
- Progress bars for resource usage
- Key insights section
- Detailed report link
- Historical comparison

**Template Variables:**
- `{{USER_NAME}}` - Account holder
- `{{REPORT_PERIOD}}` - Period (Monthly, Quarterly, etc)
- `{{REPORT_DATE_RANGE}}` - Specific date range
- `{{TOTAL_USAGE}}` - Total usage amount
- `{{AVERAGE_DAILY}}` - Daily average
- `{{PEAK_USAGE}}` - Highest usage point
- `{{COMPARISON}}` - Comparison to previous period
- `{{CATEGORY_X}}`, `{{CATEGORY_X_AMOUNT}}` - Detailed categories
- `{{STORAGE_PERCENT}}`, `{{BANDWIDTH_PERCENT}}`, `{{API_PERCENT}}` - Resource percentages
- `{{INSIGHT_1}}`, `{{INSIGHT_2}}`, `{{INSIGHT_3}}` - Key findings
- `{{DETAILED_REPORT_URL}}` - Full report link
- `{{ADDITIONAL_INFO}}` - Extra information
- `{{UNSUBSCRIBE_URL}}` - Unsubscribe link

### 25. **Webinar Invitation Email** (`webinar-invitation.html`)
Webinar registration and learning opportunity with:
- Featured speakers showcase
- Learning objectives list
- Date, time, duration info
- Webinar benefits section
- Registration CTA
- Seat availability warning
- Recording availability note

**Template Variables:**
- `{{USER_NAME}}` - Recipient name
- `{{WEBINAR_TITLE}}` - Webinar name
- `{{TOPIC}}` - Topic covered
- `{{WEBINAR_DATE}}` - Date of webinar
- `{{WEBINAR_TIME}}` - Start time
- `{{TIMEZONE}}` - Time zone
- `{{WEBINAR_DURATION}}` - Length in minutes
- `{{SPEAKER_NAME}}`, `{{SPEAKER_TITLE}}` - Speaker details
- `{{LEARNING_1}}`, `{{LEARNING_2}}`, `{{LEARNING_3}}`, `{{LEARNING_4}}` - What you'll learn
- `{{REGISTER_URL}}` - Registration link
- `{{RECORDING_MESSAGE}}` - Note about recording
- `{{UNSUBSCRIBE_URL}}` - Unsubscribe link

### 26. **Two-Factor Authentication Email** (`two-factor-auth.html`)
Two-factor auth code and security notification with:
- Large verification code display
- Code expiry timer
- Device and location details
- Security warning and best practices
- Action denial option
- Device fingerprinting info

**Template Variables:**
- `{{USER_NAME}}` - User name
- `{{AUTH_CODE}}` - 6-digit or alphanumeric code
- `{{EXPIRY_MINUTES}}` - Code expiration time
- `{{DEVICE_TYPE}}` - Device type (iPhone, Chrome, etc)
- `{{BROWSER_NAME}}` - Browser info
- `{{LOGIN_LOCATION}}` - Geographic location
- `{{LOGIN_TIME}}` - Login attempt time
- `{{ACCOUNT_HELP_URL}}` - Account security link
- `{{UNRECOGNIZED_LOGIN}}` - Boolean for denial button
- `{{DENY_LOGIN_URL}}` - Deny link
- `{{SUPPORT_URL}}` - Support contact
- `{{SECURITY_SETTINGS_URL}}` - Security settings link

### 27. **Contest Winner Notification** (`contest-winner.html`)
Contest/competition winner celebration with:
- Trophy and celebration icons
- Prize name and value display
- Prize details table
- Step-by-step claim instructions
- Terms and conditions
- Claim deadline

**Template Variables:**
- `{{USER_NAME}}` - Winner name
- `{{CONTEST_NAME}}` - Contest title
- `{{PRIZE_NAME}}` - Prize description
- `{{PRIZE_DESCRIPTION}}` - Long prize description
- `{{PRIZE_VALUE}}` - Prize monetary value
- `{{ANNOUNCEMENT_DATE}}` - When announced
- `{{CLAIM_DEADLINE}}` - Last day to claim
- `{{STEP_1}}`, `{{STEP_2}}`, `{{STEP_3}}`, `{{STEP_4}}` - Claim steps
- `{{CLAIM_URL}}` - Claim prize link
- `{{TERMS_CONDITIONS}}` - Legal terms
- `{{UNSUBSCRIBE_URL}}` - Unsubscribe link

### 28. **Account Closed Confirmation** (`account-closed.html`)
Account deletion/closure confirmation with:
- Success status badge
- Closure details table
- What happens next timeline
- Data retention and deletion info
- Download data option
- Reactivation information

**Template Variables:**
- `{{USER_NAME}}` - Account holder name
- `{{ACCOUNT_EMAIL}}` - Associated email
- `{{CLOSURE_DATE}}` - When closed
- `{{CLOSURE_REQUEST_ID}}` - Request reference
- `{{FINAL_BALANCE}}` - Account balance
- `{{RETENTION_POLICY}}` - Data retention period
- `{{DATA_DELETION_DATE}}` - When data deleted
- `{{DOWNLOAD_DATA_URL}}` - Download backup link
- `{{REACTIVATION_PERIOD}}` - Grace period for reactivation
- `{{SUPPORT_URL}}` - Support contact
- `{{PRIVACY_POLICY_URL}}` - Privacy policy link

### 29. **Billing Issue Alert** (`billing-issue-alert.html`)
Payment or billing problem notification with:
- Alert box with issue type
- Issue details and timeline
- Action required section
- Consequences if unresolved
- Update payment method button
- Support contact info

**Template Variables:**
- `{{USER_NAME}}` - Account holder
- `{{ISSUE_TYPE}}` - Type of issue
- `{{ISSUE_DESCRIPTION}}` - Detailed explanation
- `{{ISSUE_CATEGORY}}` - Category (failed payment, etc)
- `{{ISSUE_DATE}}` - When detected
- `{{ISSUE_AMOUNT}}` - Amount owed
- `{{INVOICE_NUMBER}}` - Invoice reference
- `{{RESOLUTION_DEADLINE}}` - Deadline to fix
- `{{ACTION_STEP_1}}`, `{{ACTION_STEP_2}}`, `{{ACTION_STEP_3}}` - Steps to resolve
- `{{UPDATE_BILLING_URL}}` - Update payment link
- `{{SUPPORT_URL}}` - Support contact
- `{{SUPPORT_PHONE}}` - Phone number
- `{{BILLING_FAQ_URL}}` - Billing FAQ link

### 30. **Shipment Delivered Confirmation** (`shipment-delivered.html`)
Package delivery notification with:
- Success status with date/time
- Delivery details table
- Items delivered list
- Signature and delivery location
- Next steps guidance
- Review and return options

**Template Variables:**
- `{{USER_NAME}}` - Recipient name
- `{{ORDER_NUMBER}}` - Order reference
- `{{DELIVERY_DATE}}` - Delivery date
- `{{DELIVERY_TIME}}` - Time delivered
- `{{TRACKING_NUMBER}}` - Tracking code
- `{{DELIVERY_ADDRESS}}` - Delivery location
- `{{SHIPPING_CARRIER}}` - Carrier name
- `{{RECIPIENT_NAME}}` - Who signed
- `{{ITEM_NAME}}`, `{{ITEM_QUANTITY}}`, `{{ITEM_SKU}}` - Item details
- `{{DELIVERY_LOCATION}}` - Where left (porch, etc)
- `{{PACKAGE_CONDITION}}` - Physical condition
- `{{DELIVERY_NOTES}}` - Special notes
- `{{LEAVE_REVIEW_URL}}` - Review link
- `{{ORDER_DETAILS_URL}}` - Order page link
- `{{RETURN_URL}}` - Return start link
- `{{SUPPORT_URL}}` - Support link
- `{{UNSUBSCRIBE_URL}}` - Unsubscribe link

### 31. **Monthly Summary Email** (`monthly-summary.html`)
Activity summary and insights for the month with:
- Month badge
- Statistics grid (4 key metrics)
- Highlights section
- Category breakdown table
- Trending items list
- View detailed report CTA

**Template Variables:**
- `{{USER_NAME}}` - Account holder
- `{{MONTH_YEAR}}` - Month and year
- `{{TOTAL_TRANSACTIONS}}` - Number of transactions
- `{{TOTAL_AMOUNT}}` - Total value
- `{{ENGAGEMENT_RATE}}` - Engagement percentage
- `{{RANK_OR_LEVEL}}` - Status level
- `{{HIGHLIGHT_X_TITLE}}`, `{{HIGHLIGHT_X_DESC}}` - Key highlights
- `{{CATEGORY_X}}`, `{{CATEGORY_X_VALUE}}` - Category breakdown
- `{{TREND_1}}`, `{{TREND_2}}`, `{{TREND_3}}` - Trending items
- `{{DETAILED_SUMMARY_URL}}` - Full report link
- `{{CLOSING_MESSAGE}}` - Closing message
- `{{UNSUBSCRIBE_URL}}` - Unsubscribe link

### 32. **Course Completion Certificate** (`course-completion.html`)
Course completion and certification with:
- Certificate badge and congratulations
- Course details table
- Achievements list
- Skills acquired badges
- Download and share options
- Next learning recommendations

**Template Variables:**
- `{{USER_NAME}}` - Student name
- `{{COURSE_NAME}}` - Course title
- `{{CREDITS_EARNED}}` - Credits or points
- `{{COMPLETION_DATE}}` - When completed
- `{{COURSE_DURATION}}` - Course length
- `{{FINAL_SCORE}}` - Final percentage score
- `{{CERTIFICATE_ID}}` - Certificate reference
- `{{ACHIEVEMENT_1}}`, `{{ACHIEVEMENT_2}}`, `{{ACHIEVEMENT_3}}`, `{{ACHIEVEMENT_4}}` - Accomplishments
- `{{SKILL_NAME}}` - Skills learned (multiple)
- `{{DOWNLOAD_CERTIFICATE_URL}}` - Download link
- `{{SHARE_CERTIFICATE_URL}}` - Share link
- `{{NEXT_STEPS_MESSAGE}}` - What to do next
- `{{RECOMMENDED_COURSES}}` - Next courses
- `{{UNSUBSCRIBE_URL}}` - Unsubscribe link

### 33. **Limited Time Offer Email** (`limited-time-offer.html`)
Urgent promotion with countdown timer with:
- Urgency banner with deadline
- Discount percentage showcase
- Countdown timer (days/hours/minutes)
- Offer details and pricing
- Product grid (optional)
- Terms and conditions
- Scarcity messaging

**Template Variables:**
- `{{USER_NAME}}` - Customer name
- `{{OFFER_TITLE}}` - Offer name
- `{{DISCOUNT_AMOUNT}}` - Percentage discount
- `{{PROMO_CODE}}` - Code to use
- `{{OFFER_EXPIRY}}` - Expiration date/time
- `{{DAYS_REMAINING}}`, `{{HOURS_REMAINING}}`, `{{MINUTES_REMAINING}}` - Countdown
- `{{OFFER_INCLUDES}}` - What's included
- `{{ORIGINAL_PRICE}}` - Regular price
- `{{SALE_PRICE}}` - Discounted price
- `{{SAVINGS_AMOUNT}}`, `{{SAVINGS_PERCENTAGE}}` - Savings details
- `{{PRODUCT_NAME}}`, `{{PRODUCT_PRICE}}` - Product items
- `{{EXCLUSIONS_NOTE}}` - What's excluded
- `{{SHOP_URL}}` - Shop link
- `{{SCARCITY_MESSAGE}}` - Limited quantity note
- `{{UNSUBSCRIBE_URL}}` - Unsubscribe link

## 🎯 Features

✅ **Responsive Design** - Mobile-friendly across all devices
✅ **Cross-client Compatible** - Works with major email clients
✅ **Inline CSS** - Styles are embedded for reliability
✅ **Ready-to-use** - Copy and customize templates
✅ **Reusable Components** - Buttons, boxes, alerts, tables
✅ **Utility Classes** - Helper classes for quick styling
✅ **Helper Functions** - JavaScript utilities for template generation
✅ **Color Themes** - Modern color palette and gradients
✅ **Accessibility** - Semantic HTML and proper contrast ratios

## 🚀 Quick Start

### Method 1: Direct Use in Email Service

1. Open the desired template file (e.g., `templates/welcome.html`)
2. Copy the entire HTML content
3. Paste into your email service provider (SendGrid, Mailchimp, etc.)
4. Replace template variables with actual data:
   ```html
   <!-- Change this -->
   {{USER_NAME}}
   
   <!-- To this -->
   John Doe
   ```
5. Test and send!

### Method 2: Using JavaScript Utilities

```javascript
// Import the utility functions
const { replaceTemplateVariables } = require('./utilities/template-utils.js');

// Load template
const template = require('fs').readFileSync('./templates/welcome.html', 'utf8');

// Define variables
const variables = {
    USER_NAME: 'John Doe',
    ACTIVATION_URL: 'https://example.com/activate',
    HEADER_TITLE: 'Welcome to Our Platform!',
    HEADER_SUBTITLE: 'Let\'s get you started'
};

// Replace variables
const html = replaceTemplateVariables(template, variables);

// Send via email service
sendEmail(html);
```

### Method 3: Node.js / Backend Integration

```javascript
const TemplateEngine = require('./utilities/template-utils.js');

// Generate order summary
const order = {
    items: [
        { name: 'Widget', quantity: 2, price: 19.99 },
        { name: 'Gadget', quantity: 1, price: 49.99 }
    ],
    subtotal: 89.97,
    shipping: 10.00,
    tax: 8.40,
    total: 108.37
};

const orderHtml = TemplateEngine.generateOrderSummary(order);
```

## 📋 Available Utility Functions

### Template Variables
```javascript
replaceTemplateVariables(template, variablesObject)
// Replace all {{VARIABLE}} placeholders with values
```

### Text Processing
```javascript
escapeHtml(text)
// Escape HTML special characters

sanitizeInput(input)
// Safely prepare user input for email
```

### Formatting
```javascript
formatCurrency(amount, currency)
// Format numbers as currency (default: USD)

formatDate(date, locale)
// Format dates in human-readable format
```

### Component Generators
```javascript
generateOrderSummary(orderObject)
// Create complete order table and summary

generateAddressBlock(label, addressObject)
// Create formatted address block

generateFeaturesList(featuresArray)
// Create feature list with checkmarks

generateButton(text, url, style)
// Generate styled CTA button
```

### Validation
```javascript
validateEmail(email)
// Validate email address format
```

## 🎨 CSS Utility Classes

### Text Classes
- `.text-center`, `.text-left`, `.text-right`
- `.text-bold`, `.text-muted`
- `.text-primary`, `.text-success`, `.text-warning`, `.text-danger`

### Spacing
- `.mt-10`, `.mt-20`, `.mt-30` (margin-top)
- `.mb-10`, `.mb-20`, `.mb-30` (margin-bottom)
- `.p-10`, `.p-15`, `.p-20` (padding)

### Color Boxes
- `.box-info` - Blue information box
- `.box-success` - Green success box
- `.box-warning` - Yellow warning box
- `.box-danger` - Red danger box

### Buttons
- `.btn .btn-primary`
- `.btn .btn-success`
- `.btn .btn-warning`
- `.btn .btn-danger`
- `.btn .btn-secondary`

### Lists
- `.list-unstyled` - Remove list styling
- `.list-checked` - Checkmark bullets
- `.list-arrow` - Arrow bullets
- `.list-number` - Numbered list

### Tables
- `.table` - Basic table styling
- `.table-striped` - Alternating row colors

### Responsive
- `.hide-mobile` - Hide on mobile
- `.show-mobile` - Show only on mobile
- `.text-center-mobile` - Center text on mobile

## 🎨 Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Primary | `#667eea` | Main actions, links |
| Primary Dark | `#764ba2` | Hover states |
| Success | `#48bb78` | Confirmations |
| Warning | `#ed8936` | Alerts |
| Danger | `#f56565` | Errors |
| Info | `#3182ce` | Information |
| Text Primary | `#333` | Main text |
| Text Secondary | `#666` | Secondary text |
| Text Muted | `#999` | Muted text |
| Border | `#e2e8f0` | Dividers |
| Background Light | `#f8f9fa` | Light backgrounds |

## 📱 Responsive Breakpoints

- **Mobile**: ≤ 600px (default)
- **Tablet**: 600px - 1024px
- **Desktop**: > 1024px

All templates are optimized for mobile-first design.

## 🔒 Email Client Compatibility

✅ Gmail
✅ Outlook (web & desktop)
✅ Apple Mail
✅ Yahoo Mail
✅ AOL Mail
✅ Thunderbird
✅ Mobile clients (iOS Mail, Gmail app, Outlook app)

## 📝 Best Practices

1. **Always Test**: Send test emails to multiple email clients before mass sending
2. **Keep It Simple**: Avoid complex layouts; stick to single-column designs
3. **Image Optimization**: Compress images and use descriptive alt text
4. **Accessible Links**: Ensure buttons and links are clickable (min 44px)
5. **Font Stacks**: Use web-safe fonts with fallbacks
6. **Dark Mode**: Test with email clients' dark mode
7. **Unsubscribe Links**: Always include unsubscribe option (CAN-SPAM requirement)
8. **Plain Text**: Provide plain-text version alongside HTML

## 🔧 Customization Guide

### Change Colors
Edit CSS in the `<style>` block:
```css
.header {
    background: linear-gradient(135deg, #YOUR_COLOR1 0%, #YOUR_COLOR2 100%);
}

.button {
    background-color: #YOUR_COLOR;
}
```

### Change Fonts
Modify the font-family:
```css
body {
    font-family: 'Your Font', sans-serif;
}
```

### Add Logo
Replace header text with an image:
```html
<div class="header">
    <img src="https://example.com/logo.png" alt="Company Logo" style="max-width: 200px; height: auto;">
</div>
```

### Modify Template Variables
Add new variables in your template:
```html
<p>Hello {{CUSTOM_VARIABLE}}</p>
```

Then replace when generating:
```javascript
variables.CUSTOM_VARIABLE = 'Custom Value';
```

## 📦 Dependencies

- **None for HTML templates** - Pure HTML/CSS
- **Optional for JavaScript utilities**: Node.js

## 📄 License

Free to use and modify for personal and commercial projects.

## 🤝 Contributing

Improvements and suggestions are welcome! Feel free to customize these templates for your needs.

## 📞 Support

For issues or questions:
1. Check template variable names match your use case
2. Ensure CSS is properly embedded (don't external link stylesheets)
3. Test in multiple email clients
4. Validate HTML syntax

## 🚀 Future Enhancements

- SMS notification templates
- In-app notification email variants
- Push notification templates
- Slack/Teams integration templates
- Template version control system
- Advanced A/B testing framework
- Performance analytics dashboard
- Multi-language support framework

---

**Created:** December 2025
**Version:** 4.0.0
**Author:** PIXELFORGE STUDIO
**Repository:** https://github.com/pixelforge-studio/MailCanvasKit
**Templates:** 35 Professional Email Templates with Blue/White Design System
