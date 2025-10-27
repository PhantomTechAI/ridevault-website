# RideVault Website - GitHub Pages Deployment

This is the official landing page for RideVault mobile app with proper AdMob verification setup.

## 🚀 Quick Deployment to GitHub Pages

### Step 1: Create a GitHub Repository

1. Go to [GitHub](https://github.com) and create a new repository
2. Name it: `ridevault-website` (or any name you prefer)
3. Make it **Public**
4. Don't initialize with README (we already have files)

### Step 2: Upload Files

**Option A: Using GitHub Web Interface (Easiest)**

1. Go to your new repository on GitHub
2. Click "uploading an existing file"
3. Drag and drop ALL files from this `website` folder:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `app-ads.txt` ⚠️ **IMPORTANT: This file is required for AdMob verification**
4. Click "Commit changes"

**Option B: Using Git Command Line**

```bash
# Navigate to the website folder
cd /app/website

# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - RideVault landing page"

# Add your GitHub repository as remote (replace with your username)
git remote add origin https://github.com/YOUR_USERNAME/ridevault-website.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** tab
3. Scroll down to **Pages** section (left sidebar)
4. Under "Source", select:
   - Branch: **main**
   - Folder: **/ (root)**
5. Click **Save**

### Step 4: Get Your Website URL

After a few minutes, GitHub will provide your site URL:
- Format: `https://YOUR_USERNAME.github.io/ridevault-website/`
- This will be displayed in the GitHub Pages section

### Step 5: Verify app-ads.txt is Accessible

1. Open your browser and go to:
   ```
   https://YOUR_USERNAME.github.io/ridevault-website/app-ads.txt
   ```

2. You should see:
   ```
   google.com, pub-3792065488380669, DIRECT, f08c47fec0942fa0
   ```

✅ If you see this, your AdMob verification is ready!

### Step 6: Update Your App Store Listing

1. Go to **App Store Connect**
2. Select your RideVault app
3. Go to **App Information**
4. Add your website URL in:
   - **Marketing URL** or **Support URL**
   - Use: `https://YOUR_USERNAME.github.io/ridevault-website`
5. Save changes

### Step 7: Complete AdMob Verification

1. Go back to [Google AdMob Console](https://apps.admob.com)
2. Navigate to your app settings
3. Click "Verify app-ads.txt" or similar
4. Wait for Google to verify (can take up to 24 hours)

---

## 📝 Updating Your Website

### Update Store Links

Once your app is published:

1. Edit `index.html`
2. Find the store button links (search for `href="#"`)
3. Replace with actual App Store and Play Store URLs:
   ```html
   <!-- App Store -->
   <a href="https://apps.apple.com/app/YOUR_APP_ID" class="store-button app-store">
   
   <!-- Play Store -->
   <a href="https://play.google.com/store/apps/details?id=com.ridevault.app" class="store-button play-store">
   ```
4. Commit and push changes

### Update Content

Edit `index.html` to customize:
- App description
- Features
- Contact email
- Any other content

---

## ✅ Verification Checklist

- [ ] Repository created on GitHub
- [ ] All files uploaded (especially `app-ads.txt`)
- [ ] GitHub Pages enabled
- [ ] Website is live and accessible
- [ ] `app-ads.txt` accessible at root URL
- [ ] App Store listing updated with website URL
- [ ] AdMob verification requested

---

## 🆘 Troubleshooting

### app-ads.txt not found (404 error)
- Make sure the file is named exactly `app-ads.txt` (no extra extensions)
- File must be in the root directory (not in a subfolder)
- Wait a few minutes for GitHub Pages to update

### Website not loading
- Check if GitHub Pages is enabled in Settings
- Make sure you selected the correct branch (main)
- Wait 5-10 minutes for initial deployment

### AdMob still showing error
- Google verification can take up to 24 hours
- Make sure your App Store listing has the correct website URL
- The domain in App Store must exactly match your GitHub Pages URL

---

## 📧 Support

For issues with:
- **Website**: Check GitHub Pages documentation
- **AdMob**: Check Google AdMob Help Center
- **App Store**: Contact Apple Developer Support

---

## 🎉 You're All Set!

Your RideVault landing page is now live with proper AdMob verification. The `app-ads.txt` file at the root will allow Google to verify your app ownership and enable monetization.

**Your next steps:**
1. Share your website URL
2. Wait for AdMob verification (up to 24 hours)
3. Update store links when app is published
4. Start collecting cars! 🚗