# Kaoutar Labjioui - Portfolio

A modern, ultra-fast, and lightweight developer portfolio built with Next.js, TypeScript, and TailwindCSS.

## 🚀 Live Demo

**[kaoutar-labjioui.vercel.app](https://kaoutar-labjioui.vercel.app)** (after deployment)

## ✨ Features

- **⚡ Blazing Fast**: Built with Next.js 16 App Router for optimal performance
- **🎨 Modern Design**: Dark mode aesthetic with smooth animations
- **📱 Fully Responsive**: Mobile-first design that works on all devices
- **🔍 SEO Optimized**: Meta tags, OpenGraph, and sitemap included
- **🌙 Dark Mode**: Developer-style dark theme by default
- **✨ Smooth Animations**: Framer Motion for subtle, professional animations
- **🎯 Lighthouse Ready**: Optimized for perfect scores

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React + Custom SVG
- **Deployment**: Vercel (recommended)

## 📋 Prerequisites

- Node.js 18+
- npm or yarn

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/kaoutarlabjioui/portfolio.git
cd portfolio
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the portfolio.

## 📦 Project Structure

```
kaoutar-portfolio/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with metadata
│   │   ├── page.tsx            # Main page
│   │   └── globals.css         # Global styles
│   ├── components/
│   │   ├── Navbar.tsx          # Navigation bar
│   │   ├── Footer.tsx          # Footer
│   │   ├── Section.tsx         # Reusable section wrapper
│   │   ├── SkillBar.tsx        # Skill progress bar
│   │   ├── ProjectCard.tsx     # Project card component
│   │   ├── TimelineItem.tsx    # Timeline item for experience/education
│   │   ├── Icons.tsx           # Custom SVG icons
│   │   └── sections/
│   │       ├── Hero.tsx        # Hero section
│   │       ├── About.tsx       # About section
│   │       ├── Skills.tsx      # Skills section
│   │       ├── Projects.tsx    # Projects section
│   │       ├── Experience.tsx  # Experience section
│   │       ├── Education.tsx   # Education section
│   │       └── Contact.tsx     # Contact section
│   └── lib/
│       └── data.ts             # All portfolio data
├── public/
│   ├── robots.txt              # SEO robots file
│   └── sitemap.xml             # SEO sitemap
├── next.config.ts              # Next.js configuration
└── package.json
```

## 🎨 Customization

### Update Your Information

All content is centralized in `src/lib/data.ts`. Simply update the values:

- `personalInfo`: Name, email, social links
- `about`: Your bio
- `skills`: Technical skills with proficiency levels
- `projects`: Your projects
- `experience`: Work experience
- `education`: Educational background
- `certifications`: Professional certifications

### Change Colors

Update the CSS variables in `src/app/globals.css`:

```css
:root {
  --accent: #10b981; /* Primary accent color */
  --accent-hover: #059669; /* Hover state */
  --gradient-start: #10b981; /* Gradient start */
  --gradient-end: #3b82f6; /* Gradient end */
}
```

## 🚀 Build for Production

```bash
npm run build
```

## 🌐 Deploy on Vercel

### Option 1: Vercel CLI

```bash
npm i -g vercel
vercel
```

### Option 2: GitHub Integration

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy!

### Option 3: Direct Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/kaoutarlabjioui/portfolio)

## 📊 Performance Optimizations

- ✅ Static Site Generation (SSG)
- ✅ Image optimization with Next.js Image
- ✅ Code splitting and lazy loading
- ✅ Minimal dependencies
- ✅ Optimized CSS and JS bundles
- ✅ Security headers configured
- ✅ SEO meta tags and OpenGraph

## 🎯 Lighthouse Score Targets

- **Performance**: 95+
- **Accessibility**: 100
- **Best Practices**: 100
- **SEO**: 100

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🔧 Configuration

### Metadata

Update SEO metadata in `src/app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: "Your Name | Your Title",
  description: "Your description",
  metadataBase: new URL("https://your-domain.com"),
  // ...
};
```

### Custom Domain

1. Add your domain in Vercel settings
2. Update `metadataBase` in `layout.tsx`
3. Update `robots.txt` and `sitemap.xml`

## 📄 License

This project is open source and available under the MIT License.

## 💼 Portfolio Sections

1. **Hero** - Strong personal branding with CTA
2. **About** - Professional bio with stats
3. **Skills** - Interactive skill showcase with categories
4. **Projects** - Featured projects (SmartSupply highlighted)
5. **Experience** - Work history timeline
6. **Education** - Academic background & certifications
7. **Contact** - Contact form and social links

## 🎓 Why This Stack?

### Next.js + TypeScript

- Server-side rendering for SEO
- Type safety for maintainability
- Excellent developer experience
- Industry standard for React apps

### TailwindCSS

- Utility-first approach
- Minimal CSS bundle
- Rapid prototyping
- Consistent design system

### Framer Motion

- Smooth, performant animations
- Small bundle size
- Easy to use API
- Professional feel

## 📞 Support

For questions or issues:

- Open a GitHub issue
- Email: kalabjioui@gmail.com

---

**Built with ❤️ by Kaoutar Labjioui**
