# Deployment Guide

This guide will help you deploy your personal profile website to Cloudflare Workers/Pages.

## Prerequisites

1. **Cloudflare Account**: Sign up at [cloudflare.com](https://cloudflare.com)
2. **Wrangler CLI**: Already included in dependencies
3. **Node.js**: Version 18 or higher

## Method 1: Cloudflare Pages (Recommended)

### Option A: Git Integration (Automatic Deployments)

1. **Push to Git Repository**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Connect to Cloudflare Pages**:
   - Go to [Cloudflare Dashboard](https://dash.cloudflare.com)
   - Navigate to "Pages" → "Create a project"
   - Select "Connect to Git"
   - Choose your repository
   - Configure build settings:
     - **Build command**: `npm run export`
     - **Build output directory**: `out`
     - **Node.js version**: `18` or higher

3. **Deploy**:
   - Click "Save and Deploy"
   - Your site will be available at `https://your-project.pages.dev`

### Option B: Direct Upload

1. **Build the project**:
   ```bash
   npm run export
   ```

2. **Upload to Cloudflare Pages**:
   - Go to [Cloudflare Dashboard](https://dash.cloudflare.com)
   - Navigate to "Pages" → "Create a project"
   - Select "Upload assets"
   - Upload the contents of the `out/` folder
   - Choose a project name
   - Deploy

## Method 2: Wrangler CLI

1. **Login to Cloudflare**:
   ```bash
   npx wrangler login
   ```

2. **Create a new Pages project**:
   ```bash
   npx wrangler pages project create tharindra-profile
   ```

3. **Deploy**:
   ```bash
   npm run deploy
   ```
   
   Or manually:
   ```bash
   npm run export
   npx wrangler pages publish out
   ```

## Custom Domain Setup

1. **Add your domain to Cloudflare**:
   - Go to Cloudflare Dashboard
   - Add your domain as a new site
   - Follow the nameserver setup instructions

2. **Configure Pages Custom Domain**:
   - In your Pages project settings
   - Go to "Custom domains"
   - Add your domain (e.g., `tharindra.dev`)
   - Follow the DNS setup instructions

3. **SSL/TLS**:
   - Cloudflare automatically provides SSL certificates
   - Ensure SSL/TLS mode is set to "Full (strict)"

## Environment Variables (if needed)

If you need to add environment variables:

1. **In Cloudflare Dashboard**:
   - Go to your Pages project
   - Navigate to "Settings" → "Environment variables"
   - Add your variables for Production/Preview

2. **In wrangler.toml**:
   ```toml
   [vars]
   API_URL = "https://api.example.com"
   ```

## Performance Optimizations

Your site is already optimized for Cloudflare:

- ✅ Static site generation
- ✅ Optimized images and assets
- ✅ Minimal JavaScript bundle
- ✅ Global CDN distribution
- ✅ Automatic compression
- ✅ HTTP/2 and HTTP/3 support

## Monitoring and Analytics

1. **Cloudflare Analytics**:
   - Available in your Cloudflare dashboard
   - Provides visitor insights and performance metrics

2. **Core Web Vitals**:
   - Monitor through Google Search Console
   - Or use Cloudflare's Real User Monitoring (RUM)

## Troubleshooting

### Build Fails
- Check Node.js version (18+ required)
- Clear cache: `rm -rf .next node_modules && npm install`
- Check for TypeScript errors: `npx tsc --noEmit`

### Deployment Issues
- Verify `out/` directory contains files
- Check wrangler authentication: `npx wrangler whoami`
- Ensure correct project name in wrangler.toml

### Custom Domain Not Working
- Verify DNS records are correct
- Wait for DNS propagation (up to 24 hours)
- Check SSL/TLS settings in Cloudflare

## Support

- **Cloudflare Pages Docs**: [developers.cloudflare.com/pages](https://developers.cloudflare.com/pages)
- **Next.js Static Export**: [nextjs.org/docs/advanced-features/static-html-export](https://nextjs.org/docs/advanced-features/static-html-export)
- **Wrangler CLI**: [developers.cloudflare.com/workers/wrangler](https://developers.cloudflare.com/workers/wrangler)

---

**Your site will be lightning-fast with global edge deployment! 🚀**
