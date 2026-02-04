# 🚀 Nexora Systems - Deployment Guide for Vercel

## Quick Start Deployment

### Option 1: Deploy via Vercel Dashboard (Easiest)

1. **Prepare your code:**
   ```bash
   # Make sure all files are ready
   cd nexora-systems
   npm install
   npm run build  # Test build locally
   ```

2. **Create GitHub Repository:**
   - Go to GitHub.com
   - Create a new repository (e.g., "nexora-systems")
   - Push your code:
     ```bash
     git init
     git add .
     git commit -m "Initial commit - Nexora Systems website"
     git branch -M main
     git remote add origin https://github.com/YOUR_USERNAME/nexora-systems.git
     git push -u origin main
     ```

3. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "Add New Project"
   - Select your "nexora-systems" repository
   - Vercel will auto-detect Angular settings:
     - Framework Preset: Angular
     - Build Command: `npm run build` (auto-detected)
     - Output Directory: `dist/nexora-systems/browser` (auto-detected)
   - Click "Deploy"
   - Wait 2-3 minutes for deployment
   - Your site will be live at: `https://your-project.vercel.app`

### Option 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Navigate to project
cd nexora-systems

# Login to Vercel
vercel login

# Deploy
vercel

# Follow prompts:
# - Set up and deploy? Yes
# - Which scope? [Your account]
# - Link to existing project? No
# - Project name: nexora-systems
# - Directory: ./
# - Override settings? No

# For production deployment
vercel --prod
```

## 🎨 Customization Before Deployment

### Update Contact Information

Edit `/src/app/components/contact/contact.ts`:
```typescript
// Update email in onSubmit() method
const mailtoLink = `mailto:YOUR_EMAIL@example.com?subject=...`;
```

Edit `/src/app/components/contact/contact.html`:
```html
<!-- Update phone and email -->
<a href="mailto:YOUR_EMAIL@example.com">YOUR_EMAIL@example.com</a>
<a href="tel:+YOUR_PHONE">+YOUR_PHONE</a>
```

### Add Social Media Links

Edit `/src/app/components/footer/footer.html`:
```html
<a href="https://facebook.com/YOUR_PAGE" class="social-icon">FB</a>
<a href="https://linkedin.com/in/YOUR_PROFILE" class="social-icon">LN</a>
<a href="https://github.com/YOUR_USERNAME" class="social-icon">GH</a>
```

## 🌐 Custom Domain Setup

1. **Buy a domain** (e.g., from Namecheap, GoDaddy)

2. **Add to Vercel:**
   - Go to your project on Vercel
   - Click "Settings" → "Domains"
   - Enter your domain (e.g., nexorasystems.com)
   - Follow DNS configuration instructions

3. **Configure DNS:**
   - Add A record: `76.76.21.21`
   - Add CNAME record: `cname.vercel-dns.com`

## 📊 Post-Deployment

### Analytics Setup
Add Vercel Analytics in your project settings

### Performance Optimization
- Vercel automatically optimizes images
- Gzip compression enabled
- CDN distribution worldwide

### SEO
- Update `src/index.html` meta tags
- Submit sitemap to Google Search Console
- Add Google Analytics (optional)

## 🔧 Troubleshooting

### Build Fails
```bash
# Clear cache and rebuild
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Routing Issues
- Make sure `vercel.json` is in the root directory
- Check that rewrites are configured correctly

### Environment Variables
If you need API keys or environment variables:
1. Go to Vercel Project Settings
2. Navigate to "Environment Variables"
3. Add your variables

## 📞 Support

If you need help:
- Email: ahmedmghaieth9@gmail.com
- Phone: +216 53396182

## ✅ Deployment Checklist

- [ ] Code pushed to GitHub
- [ ] Vercel project created
- [ ] Build successful
- [ ] Website accessible
- [ ] Contact form working
- [ ] Mobile responsive checked
- [ ] Social media links updated
- [ ] Custom domain configured (optional)
- [ ] Analytics setup (optional)

---

**Your website will be live in minutes! 🎉**
