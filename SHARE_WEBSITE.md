# How to Share Website with Client

## Option 1: Quick Testing - Use ngrok (Recommended for Testing)

### Step 1: Install ngrok
```bash
# Download from https://ngrok.com/download
# Or install via npm:
npm install -g ngrok
```

### Step 2: Start your server (if not already running)
```bash
npm start
```

### Step 3: Create public tunnel
```bash
ngrok http 3000
```

### Step 4: Share the URL
ngrok will provide a public URL like:
```
https://abc123.ngrok.io
```
**Share this URL with your client!**

**Note:** Free ngrok URLs expire after 2 hours. For permanent URLs, upgrade to paid plan.

---

## Option 2: Deploy to Free Hosting (Permanent Solution)

### A. Deploy to Railway (Recommended - Easy & Free)

1. **Sign up at Railway.app** (free tier available)
2. **Connect your GitHub repository** (or upload files)
3. **Add environment variables** from your `.env` file
4. **Deploy** - Railway auto-detects Node.js
5. **Get your public URL** - Railway provides a free `.railway.app` domain

**Railway Setup:**
- Go to: https://railway.app
- Click "New Project"
- Select "Deploy from GitHub repo" or "Empty Project"
- Add environment variables
- Deploy!

### B. Deploy to Render (Free Tier Available)

1. **Sign up at Render.com**
2. **Create new Web Service**
3. **Connect GitHub repo** or upload files
4. **Configure:**
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Environment: Node
5. **Add environment variables**
6. **Deploy** - Get free `.onrender.com` URL

### C. Deploy to Vercel (Frontend) + Railway/Render (Backend)

**For Frontend:**
- Deploy `public/` folder to Vercel (free)

**For Backend:**
- Deploy backend to Railway or Render
- Update API URLs in frontend

---

## Option 3: Use MongoDB Atlas + Cloud Hosting

### Setup MongoDB Atlas (Free)

1. **Sign up at MongoDB Atlas** (free tier)
2. **Create a cluster** (free M0 tier)
3. **Get connection string**
4. **Update `.env`:**
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/pio-wll
   ```

### Deploy Backend

Use Railway, Render, or Heroku with:
- MongoDB Atlas connection string
- Email SMTP settings
- All environment variables

---

## Option 4: Use LocalTunnel (Alternative to ngrok)

### Install and Run
```bash
npm install -g localtunnel
lt --port 3000
```

**Share the provided URL with client**

---

## Quick Comparison

| Method | Speed | Cost | Permanent | Best For |
|--------|-------|------|-----------|----------|
| ngrok | ⚡ Instant | Free/Paid | No (2hr free) | Quick testing |
| Railway | 🚀 5-10 min | Free tier | Yes | Production |
| Render | 🚀 5-10 min | Free tier | Yes | Production |
| LocalTunnel | ⚡ Instant | Free | No | Quick testing |

---

## Recommended: Railway Deployment (Step-by-Step)

### 1. Prepare for Deployment

Create `Procfile` (for Railway):
```
web: node server.js
```

### 2. Sign up at Railway
- Go to https://railway.app
- Sign up with GitHub

### 3. Create New Project
- Click "New Project"
- Select "Deploy from GitHub repo"
- Or "Empty Project" and upload files

### 4. Add Environment Variables
In Railway dashboard, add all variables from `.env`:
- PORT (Railway sets this automatically)
- MONGODB_URI
- SMTP_HOST
- SMTP_PORT
- SMTP_USER
- SMTP_PASS
- ADMIN_EMAIL
- NODE_ENV=production

### 5. Deploy
- Railway auto-detects Node.js
- Runs `npm install`
- Runs `npm start`
- Provides public URL

### 6. Share URL
Railway provides a URL like:
```
https://your-project.railway.app
```

**Share this with your client!**

---

## Important Notes

### Before Sharing:

1. **Update Contact Information**
   - Replace placeholder phone: `+974 XXXX XXXX`
   - Replace placeholder email: `info@pio-wll.qa`
   - Update social media links

2. **Configure Email**
   - Set up SMTP credentials
   - Test email sending

3. **Configure MongoDB**
   - Use MongoDB Atlas for cloud deployment
   - Or ensure local MongoDB is accessible

4. **Test Everything**
   - Test contact form
   - Test resume upload
   - Test email notifications

---

## Quick Start: ngrok (Fastest for Testing)

```bash
# 1. Install ngrok
npm install -g ngrok

# 2. Make sure server is running
npm start

# 3. In new terminal, run:
ngrok http 3000

# 4. Copy the HTTPS URL (e.g., https://abc123.ngrok.io)
# 5. Share with client!
```

---

## Production Deployment Checklist

- [ ] Update all placeholder content
- [ ] Configure MongoDB Atlas
- [ ] Set up email SMTP
- [ ] Add custom domain (optional)
- [ ] Enable HTTPS (automatic on Railway/Render)
- [ ] Test all forms
- [ ] Test file uploads
- [ ] Test email sending
- [ ] Update README with production URL

---

**Need help? Check the deployment platform's documentation or contact support.**

