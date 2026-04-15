# Portfolio Deployment Guide

## 🚀 Quick Deploy to Vercel

### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial portfolio commit"
git remote add origin https://github.com/kaoutarlabjioui/portfolio.git
git push -u origin main
```

### Step 2: Deploy on Vercel

#### Option A: Vercel Dashboard
1. Go to https://vercel.com
2. Click "New Project"
3. Import your GitHub repository
4. Keep default settings
5. Click "Deploy"

#### Option B: Vercel CLI
```bash
npm i -g vercel
vercel login
vercel
```

### Step 3: Configure Custom Domain (Optional)
1. Go to your Vercel project settings
2. Navigate to "Domains"
3. Add your custom domain
4. Update DNS records as instructed

## 📊 Post-Deployment Checklist

- [ ] Update `metadataBase` in `src/app/layout.tsx` with your actual domain
- [ ] Update URLs in `public/robots.txt`
- [ ] Update URLs in `public/sitemap.xml`
- [ ] Add your profile photo (optional)
- [ ] Create and add OG image for social sharing
- [ ] Test all links and social media URLs
- [ ] Run Lighthouse audit in Chrome DevTools
- [ ] Submit sitemap to Google Search Console

## 🎨 Optional Enhancements

### Add Profile Photo
1. Add your photo to `public/` folder
2. Update Hero component to display it

### Add OG Image
1. Create a 1200x630px image
2. Save as `public/og-image.png`
3. Already configured in metadata!

### Add Analytics
1. Sign up for Vercel Analytics or Google Analytics
2. Add tracking code to `src/app/layout.tsx`

## 🔧 Environment Variables (if needed)

Create `.env.local` for local development:

```env
# Not required for basic portfolio
# Add here if you integrate forms, APIs, etc.
```

## 📈 Performance Tips

1. **Keep images optimized** - Use WebP format
2. **Minimize dependencies** - Only add what you need
3. **Use static generation** - Already configured
4. **Enable Vercel Analytics** - Monitor performance

## 🐛 Troubleshooting

### Build Fails
- Check TypeScript errors: `npm run build`
- Verify all imports are correct
- Check for missing dependencies

### Styles Not Loading
- Clear `.next` folder: `rm -rf .next`
- Rebuild: `npm run build`

### SEO Issues
- Verify `robots.txt` allows crawling
- Check `sitemap.xml` URLs
- Use Google Search Console to test

## 📞 Need Help?

- Next.js Docs: https://nextjs.org/docs
- Vercel Docs: https://vercel.com/docs
- TailwindCSS Docs: https://tailwindcss.com/docs

---

**Your portfolio is ready to impress! 🎉**
