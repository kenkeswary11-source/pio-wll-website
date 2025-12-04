# 🚂 Railway Deployment Guide - Step by Step

## Complete Guide to Deploy Your Website to Railway

---

## 📋 Prerequisites

- ✅ GitHub account (free)
- ✅ Railway account (free tier available)
- ✅ Your project code ready

---

## 🚀 Step-by-Step Deployment

### Step 1: Prepare Your Project

Your project is already ready! I've created:
- ✅ `railway.json` - Railway configuration
- ✅ `Procfile` - Process file for Railway
- ✅ All code files in place

### Step 2: Create GitHub Repository (If Not Already Done)

1. **Go to GitHub:** https://github.com
2. **Click "New repository"** (or use existing)
3. **Name it:** `pio-wll-website` (or any name)
4. **Initialize with README** (optional)
5. **Click "Create repository"**

### Step 3: Push Your Code to GitHub

Open terminal in your project folder and run:

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - PIO W.L.L website"

# Add remote (replace YOUR_USERNAME and REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**OR** use GitHub Desktop or VS Code Git integration.

---

### Step 4: Sign Up for Railway

1. **Go to Railway:** https://railway.app
2. **Click "Start a New Project"**
3. **Sign up with GitHub** (recommended - one click)
4. **Authorize Railway** to access your GitHub

---

### Step 5: Create New Project on Railway

1. **Click "New Project"**
2. **Select "Deploy from GitHub repo"**
3. **Choose your repository** (`pio-wll-website` or your repo name)
4. **Railway will automatically detect Node.js**

---

### Step 6: Configure Environment Variables

1. **Click on your project** in Railway dashboard
2. **Click "Variables"** tab
3. **Add these environment variables:**

```
PORT=3000
NODE_ENV=production
MONGODB_URI=your-mongodb-connection-string
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
ADMIN_EMAIL=admin@pio-wll.qa
```

**Important:**
- Replace `your-mongodb-connection-string` with your MongoDB Atlas connection string
- Replace email credentials with your actual SMTP settings
- Railway will automatically set `PORT` - you can keep it or remove it

---

### Step 7: Set Up MongoDB Atlas (If Not Already Done)

1. **Go to MongoDB Atlas:** https://www.mongodb.com/cloud/atlas
2. **Sign up** (free tier available)
3. **Create a cluster** (free M0 tier)
4. **Create database user:**
   - Database Access → Add New Database User
   - Username: `pio-wll-user`
   - Password: (generate secure password)
5. **Whitelist IP:**
   - Network Access → Add IP Address
   - Click "Allow Access from Anywhere" (0.0.0.0/0)
6. **Get connection string:**
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password
   - Example: `mongodb+srv://pio-wll-user:password@cluster0.xxxxx.mongodb.net/pio-wll?retryWrites=true&w=majority`

---

### Step 8: Deploy!

1. **Railway will automatically start deploying** when you connect the repo
2. **Watch the build logs** - it will:
   - Install dependencies (`npm install`)
   - Start the server (`npm start`)
3. **Wait for deployment** (usually 2-5 minutes)

---

### Step 9: Get Your Public URL

1. **After deployment completes**, click on your service
2. **Click "Settings"** tab
3. **Scroll to "Domains"**
4. **Railway provides a free domain:** `https://your-project.railway.app`
5. **Copy this URL** - This is your permanent public URL!

---

### Step 10: Custom Domain (Optional)

1. **In Railway Settings → Domains**
2. **Click "Generate Domain"** (if not already generated)
3. **Or add custom domain:**
   - Click "Custom Domain"
   - Enter your domain
   - Follow DNS configuration instructions

---

## ✅ Post-Deployment Checklist

- [ ] Test the website: Visit your Railway URL
- [ ] Test contact form
- [ ] Test resume upload
- [ ] Verify email sending works
- [ ] Check MongoDB connection
- [ ] Test on mobile device
- [ ] Share URL with client!

---

## 🔧 Troubleshooting

### Build Fails

**Issue:** Build fails during `npm install`
**Solution:**
- Check `package.json` has all dependencies
- Check Railway logs for specific error
- Ensure Node.js version is compatible

### Server Crashes

**Issue:** Server starts but crashes
**Solution:**
- Check environment variables are set correctly
- Check MongoDB connection string
- Check email SMTP settings
- Review Railway logs for errors

### Database Connection Error

**Issue:** Can't connect to MongoDB
**Solution:**
- Verify MongoDB Atlas IP whitelist includes Railway IPs
- Check connection string format
- Verify database user credentials
- Ensure cluster is running

### Email Not Sending

**Issue:** Emails not being sent
**Solution:**
- Verify SMTP credentials in environment variables
- For Gmail, use App Password (not regular password)
- Check Railway logs for email errors

---

## 📊 Monitoring

### View Logs
1. Click on your service in Railway
2. Click "Deployments" tab
3. Click on latest deployment
4. View real-time logs

### Metrics
- Railway dashboard shows:
  - CPU usage
  - Memory usage
  - Network traffic
  - Request count

---

## 💰 Pricing

**Free Tier Includes:**
- ✅ $5 free credit per month
- ✅ 500 hours of usage
- ✅ Perfect for small projects
- ✅ No credit card required (for free tier)

**Paid Plans:**
- Start at $5/month for more resources
- Only pay for what you use

---

## 🔄 Updating Your Website

### Automatic Updates (Recommended)
1. **Push changes to GitHub:**
   ```bash
   git add .
   git commit -m "Update website"
   git push
   ```
2. **Railway automatically redeploys!**

### Manual Redeploy
1. Go to Railway dashboard
2. Click on your service
3. Click "Redeploy"

---

## 🎯 Quick Reference

**Railway Dashboard:** https://railway.app/dashboard
**MongoDB Atlas:** https://cloud.mongodb.com
**Your Project URL:** `https://your-project.railway.app` (after deployment)

---

## 📝 Environment Variables Template

Copy this to Railway Variables:

```env
NODE_ENV=production
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/pio-wll?retryWrites=true&w=majority
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
ADMIN_EMAIL=admin@pio-wll.qa
```

**Note:** Railway automatically sets `PORT` - don't override it.

---

## 🎉 Success!

Once deployed, you'll have:
- ✅ Permanent public URL
- ✅ No password required
- ✅ Professional domain
- ✅ Automatic HTTPS
- ✅ Auto-deploy on Git push
- ✅ Free tier available

**Share your Railway URL with your client! 🚀**

---

**Need help? Check Railway docs: https://docs.railway.app**

