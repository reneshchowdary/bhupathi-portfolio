# Push to GitHub - Step by Step Guide

## Your GitHub Details
- **Username**: reneshchowdary
- **Repository Name**: bhupathi-portfolio
- **Repository URL**: https://github.com/reneshchowdary/bhupathi-portfolio

---

## Step 1: Create the Repository on GitHub

1. Go to: https://github.com/new
2. Fill in:
   - **Repository name**: `bhupathi-portfolio`
   - **Description**: "Professional portfolio website for AML/KYC Compliance professional - Built with React, Vite, and TailwindCSS"
   - **Visibility**: Public (recommended) or Private
   - **DO NOT check**: "Add a README file", "Add .gitignore", or "Choose a license"
3. Click **"Create repository"**

---

## Step 2: Run These Commands

After creating the repository, run these commands in your terminal:

```bash
# Add the remote repository
git remote add origin https://github.com/reneshchowdary/bhupathi-portfolio.git

# Verify the remote was added
git remote -v

# Push your code to GitHub
git push -u origin main
```

---

## Step 3: Verify on GitHub

1. Go to: https://github.com/reneshchowdary/bhupathi-portfolio
2. You should see all your files
3. The README.md will be displayed on the homepage

---

## What Happens Next?

After pushing, you can:

### 1. Deploy to Netlify (Recommended - Free & Easy)

1. Go to: https://app.netlify.com/
2. Click "Add new site" → "Import an existing project"
3. Choose "GitHub" and authorize Netlify
4. Select `reneshchowdary/bhupathi-portfolio`
5. Build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
6. Click "Deploy site"
7. Your site will be live at: `https://random-name.netlify.app`
8. You can customize the domain name in site settings

### 2. Deploy to Vercel (Alternative)

1. Go to: https://vercel.com/
2. Click "Add New" → "Project"
3. Import `reneshchowdary/bhupathi-portfolio`
4. Vercel auto-detects Vite settings
5. Click "Deploy"

### 3. Set Up Continuous Deployment

Both Netlify and Vercel will automatically redeploy when you push changes to GitHub!

---

## Future Updates

After the initial push, to update your portfolio:

```bash
# Make your changes to files
# Then:

git add .
git commit -m "Description of your changes"
git push
```

The changes will automatically deploy if you set up Netlify/Vercel!

---

## Troubleshooting

### If you get "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/reneshchowdary/bhupathi-portfolio.git
```

### If you get authentication errors
You may need to use a Personal Access Token instead of password:
1. Go to: https://github.com/settings/tokens
2. Generate new token (classic)
3. Select scopes: `repo`
4. Use the token as your password when pushing

### If branch name is different
```bash
# Check current branch
git branch

# Rename to main if needed
git branch -M main
```

---

## Ready to Push!

Your repository is committed and ready. Just:
1. Create the repository on GitHub
2. Run the commands above
3. Deploy to Netlify or Vercel

**Current Status**: ✅ All code committed locally, ready to push!