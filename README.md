# Portfolio Website

A modern, responsive personal portfolio website built with Next.js 14, TypeScript, and Tailwind CSS. Designed for easy deployment on Vercel.

## ✨ Features

- **Modern Design**: Clean, minimalist, and professional layout
- **Fully Responsive**: Mobile-first design that works on all devices
- **Smooth Animations**: Framer Motion animations for enhanced user experience
- **SEO Optimized**: Complete metadata, Open Graph tags, and semantic HTML
- **Fast Performance**: Optimized for Next.js and Vercel hosting
- **TypeScript**: Fully typed for better developer experience

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository or navigate to the project directory:

```bash
cd portfolio-website
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## 📁 Project Structure

```
portfolio-website/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx             # Home page with all sections
│   └── globals.css          # Global styles
├── components/
│   ├── Navbar.tsx           # Navigation bar
│   ├── Footer.tsx           # Footer component
│   └── sections/
│       ├── Hero.tsx         # Hero section
│       ├── About.tsx        # About section
│       ├── Skills.tsx       # Skills section
│       ├── Projects.tsx     # Projects section
│       ├── Experience.tsx   # Experience section
│       └── Contact.tsx      # Contact section
├── public/                  # Static assets
├── package.json             # Dependencies
├── tsconfig.json            # TypeScript configuration
├── tailwind.config.ts       # Tailwind CSS configuration
├── next.config.js           # Next.js configuration
└── vercel.json              # Vercel deployment config
```

## 🎨 Customization

### Update Personal Information

1. **Hero Section** (`components/sections/Hero.tsx`):
   - Replace "Kabelesh K" with your name
   - Update subtitle and description

2. **About Section** (`components/sections/About.tsx`):
   - Update bio text
   - Replace profile image placeholder
   - Update resume link

3. **Skills Section** (`components/sections/Skills.tsx`):
   - Modify the skills array with your technologies

4. **Projects Section** (`components/sections/Projects.tsx`):
   - Replace project data with your actual projects
   - Update project images and descriptions

5. **Experience Section** (`components/sections/Experience.tsx`):
   - Replace with your work history

6. **Contact Section** (`components/sections/Contact.tsx`):
   - Update email and social media links
   - Integrate with your form backend (currently uses dummy handler)

7. **Metadata** (`app/layout.tsx`):
   - Update SEO metadata, title, description, and Open Graph tags

8. **Navbar** (`components/Navbar.tsx`):
   - Update logo/name if needed

### Styling

- Colors: Edit `tailwind.config.ts` to customize the color scheme
- Fonts: Modify font imports in `app/layout.tsx`
- Global styles: Update `app/globals.css`

## 🛠️ Build & Deploy

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

### Deploy to Vercel

1. Push your code to a GitHub repository

2. Visit [vercel.com](https://vercel.com) and sign in with GitHub

3. Click "New Project" and import your repository

4. Vercel will auto-detect Next.js settings

5. Click "Deploy" - your site will be live in minutes!

**Note**: The `vercel.json` file is included for configuration, but Vercel usually auto-detects Next.js projects without it.

### Environment Variables

If you need environment variables (e.g., for form submissions), add them in:
- Vercel Dashboard → Project Settings → Environment Variables
- Or create a `.env.local` file for local development (already in `.gitignore`)

## 📝 Technologies Used

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Animation library
- **Next/Image**: Optimized image component

## 🎯 Features by Section

- **Navbar**: Sticky navigation with smooth scroll, mobile menu
- **Hero**: Eye-catching introduction with CTA button
- **About**: Personal story with profile image
- **Skills**: Tech stack grid with hover effects
- **Projects**: Portfolio showcase with project cards
- **Experience**: Timeline of work history
- **Contact**: Contact form and social links
- **Footer**: Copyright and social icons

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

## 📧 Support

For questions or issues, please open an issue on GitHub or contact me through the contact form on the website.

---

**Happy Coding! 🚀**
