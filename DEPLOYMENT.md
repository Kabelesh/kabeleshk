# 🚀 Free Deployment Guide - Vercel

This guide will help you deploy your portfolio website to **Vercel** completely **FREE**!

## Why Vercel?

- ✅ **100% Free** for personal projects
- ✅ Built by the creators of Next.js - perfect compatibility
- ✅ Automatic HTTPS & SSL certificates
- ✅ Global CDN for fast loading
- ✅ Automatic deployments from Git
- ✅ Custom domain support (free tier)
- ✅ No credit card required

---

## 📋 Prerequisites

1. A GitHub account (free) - [Sign up](https://github.com)
2. Your portfolio code ready
3. Git installed on your computer

---

## 🎯 Step-by-Step Deployment

### Step 1: Create a GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the **"+"** icon in the top right → **"New repository"**
3. Repository name: `portfolio-website` (or any name you prefer)
4. Description: "My personal portfolio website"
5. Choose **Public** (required for free hosting)
6. **DO NOT** initialize with README, .gitignore, or license (we already have these)
7. Click **"Create repository"**

### Step 2: Push Your Code to GitHub

Open your terminal/command prompt in the project folder and run:

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit your code
git commit -m "Initial commit - Portfolio website"

# Add your GitHub repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/portfolio-website.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Note:** If you see authentication prompts, GitHub may ask for a Personal Access Token. You can generate one at: https://github.com/settings/tokens

### Step 3: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and click **"Sign Up"**
2. Choose **"Continue with GitHub"** (recommended - easiest option)
3. Authorize Vercel to access your GitHub account
4. After signing in, click **"Add New..."** → **"Project"**
5. Find your `portfolio-website` repository and click **"Import"**
6. Vercel will auto-detect Next.js settings:
   - **Framework Preset:** Next.js ✓
   - **Root Directory:** `./`
   - **Build Command:** `npm run build` ✓
   - **Output Directory:** `.next` ✓
   - **Install Command:** `npm install` ✓
7. Click **"Deploy"**
8. Wait 1-2 minutes for deployment to complete! ⏱️

### Step 4: Your Website is Live! 🎉

Once deployment is complete, Vercel will give you a URL like:
- `https://portfolio-website-xyz.vercel.app`

**That's it! Your website is now live on the internet!**

---

## 🔄 Automatic Updates

Every time you push changes to your GitHub repository, Vercel will automatically:
- ✅ Detect the changes
- ✅ Rebuild your website
- ✅ Deploy the updated version

**No manual deployment needed!**

---

## 🌐 Custom Domain (Optional - Still Free!)

Want a custom domain like `www.yourname.com`?

1. In Vercel dashboard, go to your project
2. Click **Settings** → **Domains**
3. Enter your domain name
4. Follow the DNS configuration instructions
5. Vercel provides SSL certificates for free!

---

## 📊 Vercel Free Tier Limits

- ✅ **Unlimited** deployments
- ✅ **100GB** bandwidth per month
- ✅ **100** builds per day
- ✅ **Custom domains** (free)
- ✅ **Automatic SSL** certificates
- ✅ **Preview deployments** for every push

**More than enough for a portfolio website!**

---

## 🔍 Alternative: Netlify (Also Free)

If you prefer Netlify:

1. Go to [netlify.com](https://netlify.com)
2. Sign up with GitHub
3. Click **"Add new site"** → **"Import an existing project"**
4. Select your GitHub repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Click **"Deploy site"**

---

## ✅ Verification Checklist

Before deploying, make sure:
- ✅ `npm run build` succeeds locally
- ✅ All your content is updated
- ✅ Resume PDF is in `public/resume/` folder
- ✅ Contact information is correct
- ✅ LinkedIn link is working

---

## 🆘 Troubleshooting

### Build Fails on Vercel
- Check the build logs in Vercel dashboard
- Make sure `package.json` has all dependencies
- Verify Node.js version compatibility

### Images Not Loading
- Ensure images are in the `public` folder
- Check image paths are correct
- Use relative paths like `/resume/Resume.pdf`

### 404 Errors
- Make sure your `app/page.tsx` exists
- Check all components are imported correctly

---

## 📞 Need Help?

- Vercel Documentation: https://vercel.com/docs
- Vercel Support: https://vercel.com/support
- GitHub Issues: Open an issue in your repository

---

**🎉 Congratulations! Your portfolio is now live on the internet!**

Share your website URL with the world! 🚀

