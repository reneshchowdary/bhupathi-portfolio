# GitHub Setup Guide

## Steps to Push Your Portfolio to GitHub

Since GitHub CLI is not installed, follow these manual steps:

### Step 1: Create a New Repository on GitHub

1. Go to [GitHub](https://github.com) and log in
2. Click the **"+"** icon in the top right corner
3. Select **"New repository"**
4. Fill in the details:
   - **Repository name**: `bhupathi-portfolio`
   - **Description**: "Professional portfolio website built with React, Vite, and TailwindCSS"
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click **"Create repository"**

### Step 2: Push Your Local Repository to GitHub

After creating the repository, GitHub will show you commands. Use these:

```bash
# Add the remote repository
git remote add origin https://github.com/YOUR_USERNAME/bhupathi-portfolio.git

# Push your code
git push -u origin main
```

**Replace `YOUR_USERNAME`** with your actual GitHub username.

### Step 3: Verify the Push

1. Refresh your GitHub repository page
2. You should see all your files uploaded
3. The README.md will be displayed on the repository homepage

---

## Alternative: Using SSH (If you have SSH keys set up)

If you prefer SSH:

```bash
git remote add origin git@github.com:YOUR_USERNAME/bhupathi-portfolio.git
git push -u origin main
```

---

## Quick Commands Reference

```bash
# Check current remote
git remote -v

# Change remote URL if needed
git remote set-url origin NEW_URL

# Push to GitHub
git push -u origin main

# Future pushes (after first push)
git push
```

---

## What's Already Done

✅ Git repository initialized
✅ All files committed with descriptive message
✅ Ready to push to GitHub

## Next Steps After Pushing

1. **Enable GitHub Pages** (optional):
   - Go to repository Settings → Pages
   - Source: Deploy from a branch
   - Branch: Select `main` and `/dist` folder
   - Or use Netlify/Vercel for better deployment

2. **Add Repository Description and Topics**:
   - Add topics: `react`, `vite`, `tailwindcss`, `portfolio`, `typescript`
   - Add website URL once deployed

3. **Set Up Deployment**:
   - Recommended: Netlify or Vercel
   - Connect your GitHub repository
   - Auto-deploy on push to main branch

---

## Troubleshooting

### If you get "Permission denied"
- Make sure you're logged into GitHub
- Check if you need to set up SSH keys or use HTTPS with personal access token

### If you get "Repository not found"
- Double-check the repository name
- Ensure the repository was created successfully
- Verify your GitHub username in the URL

### If you get "Branch main does not exist"
- Your default branch might be named differently
- Check with: `git branch`
- Rename if needed: `git branch -M main`

---

## Ready to Push!

Your local repository is ready. Just create the GitHub repository and run the push commands above.