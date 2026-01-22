# Analytics & Tracking Setup Guide

## 🔍 Google Analytics 4 (GA4)

### Step 1: Create GA4 Property
1. Go to https://analytics.google.com/
2. Click "Admin" → "Create Property"
3. Name: "Tambola Ticket Generator"
4. Set timezone and currency
5. Get your Measurement ID (format: G-XXXXXXXXXX)

### Step 2: Add Tracking Code

Add this code to `index.html` right before `</head>`:

```html
<!-- Google Analytics 4 -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX', {
    'page_title': document.title,
    'page_path': window.location.pathname
  });
</script>
```

### Step 3: Track Custom Events

Add this utility file: `src/utils/analytics.js`

```javascript
// Analytics utility functions
export const trackEvent = (eventName, parameters = {}) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, parameters);
  }
};

// Track ticket generation
export const trackTicketGeneration = (numberOfTickets) => {
  trackEvent('generate_tickets', {
    event_category: 'Ticket_Generation',
    event_label: 'Bulk_Generate',
    value: numberOfTickets
  });
};

// Track downloads
export const trackDownload = (type, count = 1) => {
  trackEvent('download', {
    event_category: 'Downloads',
    event_label: type, // 'PNG', 'PDF', 'Bulk_PNG', 'Bulk_PDF'
    value: count
  });
};

// Track mapping
export const trackBoxMapping = (mode) => {
  trackEvent('box_mapping', {
    event_category: 'Mapping',
    event_label: mode // 'single' or 'grid'
  });
};

// Track page views
export const trackPageView = (pageName) => {
  trackEvent('page_view', {
    page_title: pageName
  });
};
```

### Step 4: Integrate in Components

In `TicketGenerationMode.jsx`:
```javascript
import { trackTicketGeneration, trackDownload } from '../utils/analytics';

const generateTickets = () => {
  // ... existing code ...
  trackTicketGeneration(numberOfTickets);
  // ... rest of code ...
};

const downloadAllPDF = async () => {
  // ... existing code ...
  trackDownload('Bulk_PDF', allGeneratedTickets.length);
  // ... rest of code ...
};
```

In `BoxMappingMode.jsx`:
```javascript
import { trackBoxMapping } from '../utils/analytics';

const handleCanvasClick = (e) => {
  // ... existing code ...
  trackBoxMapping(mappingMode);
  // ... rest of code ...
};
```

---

## 📊 Google Search Console

### Setup Steps
1. Go to https://search.google.com/search-console
2. Add property → Enter domain
3. Verify ownership:
   - **Option A**: DNS verification (recommended)
   - **Option B**: HTML file upload
   - **Option C**: Meta tag

### HTML Meta Tag Verification
Add to `index.html` in `<head>`:
```html
<meta name="google-site-verification" content="YOUR_VERIFICATION_CODE" />
```

### Submit Sitemap
1. Go to Sitemaps section
2. Enter: `sitemap.xml`
3. Click "Submit"

### Monitor
- Coverage: Check indexed pages
- Performance: Track search queries
- Enhancements: Check mobile usability

---

## 🎯 Facebook Pixel (Optional)

### Setup
1. Create Facebook Business account
2. Go to Events Manager → Create Pixel
3. Get Pixel ID

### Add to index.html
```html
<!-- Facebook Pixel Code -->
<script>
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', 'YOUR_PIXEL_ID');
fbq('track', 'PageView');
</script>
<noscript>
<img height="1" width="1" style="display:none"
src="https://www.facebook.com/tr?id=YOUR_PIXEL_ID&ev=PageView&noscript=1"/>
</noscript>
```

### Track Events
```javascript
// Track ticket generation
if (window.fbq) {
  fbq('track', 'Lead', {
    content_name: 'Ticket Generation',
    value: numberOfTickets
  });
}
```

---

## 🐦 Twitter Pixel (Optional)

### Setup
1. Go to https://ads.twitter.com/
2. Tools → Conversion tracking
3. Create pixel → Get Pixel ID

### Add to index.html
```html
<!-- Twitter Pixel -->
<script>
!function(e,t,n,s,u,a){e.twq||(s=e.twq=function(){s.exe?s.exe.apply(s,arguments):s.queue.push(arguments);
},s.version='1.1',s.queue=[],u=t.createElement(n),u.async=!0,u.src='https://static.ads-twitter.com/uwt.js',
a=t.getElementsByTagName(n)[0],a.parentNode.insertBefore(u,a))}(window,document,'script');
twq('config','YOUR_PIXEL_ID');
</script>
```

---

## 📈 Hotjar (User Behavior)

### Setup
1. Sign up at https://www.hotjar.com/
2. Create site → Get Tracking Code
3. Add to index.html

```html
<!-- Hotjar Tracking Code -->
<script>
(function(h,o,t,j,a,r){
    h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
    h._hjSettings={hjid:YOUR_HJID,hjsv:6};
    a=o.getElementsByTagName('head')[0];
    r=o.createElement('script');r.async=1;
    r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
    a.appendChild(r);
})(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
</script>
```

### Features
- Heatmaps: See where users click
- Recordings: Watch user sessions
- Surveys: Collect feedback
- Funnels: Track conversion paths

---

## 🚨 Microsoft Clarity (Free Alternative)

### Setup
1. Go to https://clarity.microsoft.com/
2. Create project
3. Get tracking code

```html
<!-- Microsoft Clarity -->
<script type="text/javascript">
(function(c,l,a,r,i,t,y){
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "YOUR_PROJECT_ID");
</script>
```

**Benefits**: 
- 100% Free
- Unlimited sessions
- Heatmaps included
- Privacy-focused

---

## 🎨 Event Tracking Examples

### Complete Events List
```javascript
// User actions
trackEvent('mode_switch', { mode: 'generation' });
trackEvent('background_upload', { file_size: fileSize });
trackEvent('mapping_export', { boxes_count: 54 });
trackEvent('ticket_preview', { ticket_number: 1 });
trackEvent('grid_mode_used', { rows: 3, cols: 9 });

// Downloads
trackEvent('download_png', { type: 'single' });
trackEvent('download_pdf', { type: 'bulk', count: 10 });

// Errors
trackEvent('generation_error', { error_type: 'invalid_mapping' });
trackEvent('upload_error', { file_type: 'invalid' });

// Engagement
trackEvent('view_ticket_data', { ticket_set: 1 });
trackEvent('navigation', { direction: 'next' });
```

---

## 📊 Dashboard Setup

### Key Metrics to Track

1. **Traffic Metrics**
   - Total visitors
   - New vs returning
   - Traffic sources
   - Geographic location

2. **Engagement Metrics**
   - Tickets generated
   - Downloads (PNG vs PDF)
   - Mapping mode usage
   - Time on site

3. **Conversion Goals**
   - Tickets created
   - Successful downloads
   - Mapping exports
   - Social shares

4. **Technical Metrics**
   - Page load time
   - Error rate
   - Browser compatibility
   - Device breakdown

### Create Custom Dashboard
1. Go to GA4 → Reports → Library
2. Create custom report with:
   - Ticket generation funnel
   - Download completion rate
   - User journey flow
   - Popular features

---

## 🔐 Privacy Compliance

### Add Privacy Policy
Link in footer to privacy policy page covering:
- Analytics usage
- Cookie policy
- Data collection
- User rights (GDPR)

### Cookie Consent Banner
Simple implementation:
```html
<div id="cookie-banner" style="position: fixed; bottom: 0; width: 100%; background: #333; color: #fff; padding: 20px; text-align: center; z-index: 9999;">
  <p>We use cookies to improve your experience. <a href="/privacy" style="color: #4CAF50;">Learn more</a></p>
  <button onclick="acceptCookies()" style="background: #4CAF50; color: white; border: none; padding: 10px 20px; cursor: pointer;">Accept</button>
</div>

<script>
function acceptCookies() {
  localStorage.setItem('cookiesAccepted', 'true');
  document.getElementById('cookie-banner').style.display = 'none';
}

if (localStorage.getItem('cookiesAccepted')) {
  document.getElementById('cookie-banner').style.display = 'none';
}
</script>
```

---

**Start tracking from day one to understand your users and improve the product! 📊**
