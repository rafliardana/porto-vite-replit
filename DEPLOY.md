# Deploy to GitHub Pages

This guide will help you deploy your portfolio to GitHub Pages for free hosting.

## Quick Setup (5 minutes)

### Step 1: Update Repository Name

Edit `vite.config.js` and replace `your-repo-name` with your actual GitHub repository name:

```js
base: process.env.GITHUB_PAGES ? '/your-repo-name/' : '/',
```

For example, if your repo is at `github.com/username/portfolio`, change it to:
```js
base: process.env.GITHUB_PAGES ? '/portfolio/' : '/',
```

**Note:** If you're deploying to `username.github.io` (without a repo name), use:
```js
base: process.env.GITHUB_PAGES ? '/' : '/',
```

### Step 2: Push to GitHub

If you haven't already, create a GitHub repository and push your code:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/username/your-repo-name.git
git push -u origin main
```

### Step 3: Enable GitHub Pages

1. Go to your GitHub repository
2. Click **Settings** → **Pages**
3. Under **Build and deployment**, set **Source** to **GitHub Actions**

### Step 4: Wait for Deployment

1. Go to the **Actions** tab in your repository
2. Watch the "Deploy to GitHub Pages" workflow run
3. Once complete (usually 1-2 minutes), your site will be live!

**Note:** The GitHub Actions workflow is already configured to build with the correct base path automatically. You don't need to modify the workflow file.

Your portfolio will be available at:
```
https://username.github.io/your-repo-name/
```

## Automatic Updates

Every time you push to the `main` branch, GitHub Actions will automatically:
- Build your portfolio
- Deploy the updated version to GitHub Pages
- Make it live in 1-2 minutes

## Manual Build (Optional)

If you want to build locally first to check:

```bash
npm run build:github
npm run preview
```

## Troubleshooting

### Blank page or 404 errors
- Make sure `base` in `vite.config.js` matches your repository name exactly
- Check that it ends with a `/` like `/portfolio/`

### GitHub Actions fails
- Go to **Settings** → **Actions** → **General**
- Set **Workflow permissions** to "Read and write permissions"

### Site not updating
- Check the **Actions** tab for errors
- Clear your browser cache and try again

## Using a Custom Domain (Optional)

1. In your repository, go to **Settings** → **Pages**
2. Under **Custom domain**, enter your domain (e.g., `portfolio.example.com`)
3. Follow GitHub's instructions to configure your DNS settings

Once configured, update `vite.config.js`:
```js
base: '/',
```

## Cost

GitHub Pages is **completely free** for:
- Unlimited public repositories
- Unlimited bandwidth
- 100GB storage per month

Perfect for hosting your portfolio!
