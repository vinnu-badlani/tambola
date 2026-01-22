# 🚀 Complete Deployment Guide

## Quick Deploy Options

### Option 1: Vercel (Recommended - Easiest)

#### Steps:
1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Build Project**
   ```bash
   npm run build
   ```

3. **Deploy**
   ```bash
   vercel
   ```

4. **Follow prompts**:
   - Set project name: `tambola-generator`
   - Link to existing project? No
   - Set deployment region: Choose closest to target audience

5. **Custom Domain**:
   ```bash
   vercel domains add tambolagenerator.com
   ```
   - Add DNS records as shown
   - SSL automatically configured

#### Vercel Configuration
Create `vercel.json`:
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "SAMEORIGIN" },
        { "key": "X-XSS-Protection", "value": "1; mode=block" }
      ]
    },
    {
      "source": "/static/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }
      ]
    }
  ]
}
```

---

### Option 2: Netlify

#### Steps:
1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Build Project**
   ```bash
   npm run build
   ```

3. **Deploy**
   ```bash
   netlify deploy --prod
   ```

4. **Link Domain**:
   - Go to Netlify dashboard
   - Domain settings → Add custom domain
   - Follow DNS instructions

#### Netlify Configuration
Create `netlify.toml`:
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "SAMEORIGIN"
    X-XSS-Protection = "1; mode=block"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"

[[headers]]
  for = "/static/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
```

---

### Option 3: GitHub Pages

#### Steps:
1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**:
   ```json
   {
     "homepage": "https://yourusername.github.io/tambola-generator",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Update vite.config.js**:
   ```javascript
   export default defineConfig({
     base: '/tambola-generator/',
     plugins: [react()],
   });
   ```

4. **Deploy**:
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages**:
   - Repo Settings → Pages
   - Source: `gh-pages` branch
   - Save

---

### Option 4: Traditional Hosting (cPanel/Apache)

#### Steps:
1. **Build Project**
   ```bash
   npm run build
   ```

2. **Upload dist/ folder**:
   - Via FTP/SFTP
   - Upload all files from `dist/` to `public_html/`

3. **Verify .htaccess**:
   - Ensure `.htaccess` is in root
   - Check mod_rewrite is enabled

4. **Setup SSL**:
   - Use Let's Encrypt (cPanel has built-in support)
   - Or upload SSL certificate manually

5. **Test**:
   - Visit https://yourdomain.com
   - Check all routes work
   - Test downloads

---

### Option 5: Docker Deployment

#### Dockerfile
Create `Dockerfile`:
```dockerfile
# Build stage
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### nginx.conf
Create `nginx.conf`:
```nginx
server {
    listen 80;
    server_name _;
    root /usr/share/nginx/html;
    index index.html;

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;

    # SPA routing
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location /assets {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
}
```

#### Deploy Commands
```bash
# Build image
docker build -t tambola-generator .

# Run container
docker run -d -p 80:80 --name tambola tambola-generator

# Or use Docker Compose
docker-compose up -d
```

#### docker-compose.yml
```yaml
version: '3.8'
services:
  web:
    build: .
    ports:
      - "80:80"
    restart: unless-stopped
```

---

## Post-Deployment Checklist

### 1. Verify Deployment
- [ ] Site loads correctly
- [ ] All routes work (SPA routing)
- [ ] Image uploads work
- [ ] Ticket generation works
- [ ] Downloads work (PNG & PDF)
- [ ] Mobile responsive

### 2. Test SEO
- [ ] Meta tags visible (view source)
- [ ] robots.txt accessible
- [ ] sitemap.xml accessible
- [ ] Structured data valid
- [ ] Social media previews work

### 3. Performance Check
- [ ] Run Lighthouse audit
- [ ] Check PageSpeed Insights
- [ ] Verify Gzip compression
- [ ] Test on slow 3G
- [ ] Check image optimization

### 4. Analytics
- [ ] Google Analytics tracking
- [ ] Search Console verified
- [ ] Events firing correctly
- [ ] Goals configured

### 5. Security
- [ ] HTTPS working
- [ ] Security headers present
- [ ] CORS configured correctly
- [ ] No mixed content warnings

---

## Domain Configuration

### DNS Records Setup

```
Type    Name    Value                       TTL
A       @       Your_Server_IP              3600
A       www     Your_Server_IP              3600
CNAME   www     yourdomain.com              3600
TXT     @       "v=spf1 include:_spf.google.com ~all"
```

### Cloudflare Setup (Recommended)

1. **Sign up**: https://cloudflare.com
2. **Add site**: Enter your domain
3. **Update nameservers**: As instructed by Cloudflare
4. **Enable features**:
   - [x] Always Use HTTPS
   - [x] Auto Minify (CSS, JS, HTML)
   - [x] Brotli compression
   - [x] Rocket Loader (optional)

5. **Page Rules** (Free plan: 3 rules):
   ```
   Rule 1: *tambolagenerator.com/*
   - Cache Level: Standard
   - Browser Cache TTL: 4 hours
   
   Rule 2: *tambolagenerator.com/assets/*
   - Cache Level: Cache Everything
   - Edge Cache TTL: 1 month
   ```

---

## Monitoring Setup

### 1. Uptime Monitoring

#### UptimeRobot (Free)
- Sign up: https://uptimerobot.com
- Add monitor: HTTP(S)
- URL: https://tambolagenerator.com
- Interval: 5 minutes
- Alert contacts: Email, SMS

### 2. Error Tracking

#### Sentry (Optional)
```bash
npm install @sentry/react
```

```javascript
// src/main.jsx
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  integrations: [new Sentry.BrowserTracing()],
  tracesSampleRate: 1.0,
});
```

### 3. Performance Monitoring

#### Web Vitals
```javascript
// src/main.jsx
import {getCLS, getFID, getFCP, getLCP, getTTFB} from 'web-vitals';

function sendToAnalytics(metric) {
  if (window.gtag) {
    gtag('event', metric.name, {
      value: Math.round(metric.value),
      event_category: 'Web Vitals',
      event_label: metric.id,
      non_interaction: true,
    });
  }
}

getCLS(sendToAnalytics);
getFID(sendToAnalytics);
getFCP(sendToAnalytics);
getLCP(sendToAnalytics);
getTTFB(sendToAnalytics);
```

---

## Backup Strategy

### 1. Code Backup
- Git repository (GitHub/GitLab/Bitbucket)
- Regular commits and tags
- Protected main branch

### 2. User Data
- Not applicable (no backend)
- Mapping JSONs downloaded by users

### 3. Deployment Rollback
```bash
# Vercel
vercel rollback

# Netlify
netlify deploy --restore

# Git
git revert HEAD
git push origin main
```

---

## Scaling Considerations

### CDN Distribution
- Cloudflare (Free tier is sufficient)
- AWS CloudFront (if on AWS)
- Fastly (enterprise)

### Caching Strategy
```
HTML: 1 hour (revalidate)
CSS/JS: 1 year (versioned filenames)
Images: 1 year
Fonts: 1 year
```

### Load Testing
```bash
# Install Apache Bench
apt-get install apache2-utils

# Test 1000 requests, 10 concurrent
ab -n 1000 -c 10 https://tambolagenerator.com/
```

---

## Troubleshooting

### Issue: 404 on refresh
**Solution**: SPA routing not configured
- Vercel: Add rewrites in vercel.json
- Netlify: Add redirects in netlify.toml
- Apache: Check .htaccess mod_rewrite

### Issue: Mixed content warnings
**Solution**: Update all URLs to HTTPS
- Check external resources
- Update API calls
- Verify image URLs

### Issue: Slow initial load
**Solution**: 
- Enable code splitting
- Lazy load components
- Optimize images
- Use CDN

### Issue: Build fails
**Solution**:
```bash
# Clear cache
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## Continuous Deployment (CI/CD)

### GitHub Actions
Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Build
        run: npm run build
        
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
```

---

## Support & Maintenance

### Regular Tasks
- **Daily**: Check analytics, uptime
- **Weekly**: Review errors, user feedback
- **Monthly**: Performance audit, security updates
- **Quarterly**: Feature updates, SEO review

### Update Dependencies
```bash
# Check outdated packages
npm outdated

# Update safely
npm update

# Major version updates
npm install package@latest
```

---

**🎉 You're Ready to Launch! Good luck with your deployment!**
