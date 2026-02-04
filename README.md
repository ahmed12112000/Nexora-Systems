# Nexora Systems - Professional Website

A modern, professional website built with Angular 19 for Nexora Systems - showcasing tech services, automation, and digital solutions.

## 🚀 Features

- **Modern UI/UX**: Professional design with blue tech theme
- **Responsive**: Fully responsive design for all devices
- **Performance**: Optimized for speed and SEO
- **Sections**:
  - Hero section with animated elements
  - Services showcase
  - About section with statistics
  - Contact form with validation
  - Professional footer

## 🛠️ Technologies

- Angular 19
- TypeScript
- SCSS
- Responsive Design
- Modern CSS (Grid, Flexbox, Animations)

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm start

# Build for production
npm run build
```

## 🌐 Deploy to Vercel

### Method 1: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Method 2: GitHub + Vercel

1. Push this code to your GitHub repository
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Angular and configure settings
6. Click "Deploy"

### Vercel Configuration

The project includes a `vercel.json` file for proper Angular routing:

```json
{
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ]
}
```

## 📧 Contact Information

- **Email**: ahmedmghaieth9@gmail.com
- **Phone**: +216 53396182
- **Location**: Tunis, Tunisia

## 📄 License

© 2026 Nexora Systems. All rights reserved.
