# ⚡ Quick Railway Setup (5 Minutes)

## Fastest Way to Deploy

### 1. Push to GitHub (2 min)
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
git push -u origin main
```

### 2. Deploy on Railway (3 min)
1. Go to: https://railway.app
2. Sign up with GitHub
3. New Project → Deploy from GitHub
4. Select your repo
5. Add environment variables (see below)
6. Deploy!

### 3. Get Your URL
Railway gives you: `https://your-project.railway.app`

**Done! Share this URL with your client!**

---

## Environment Variables to Add

In Railway → Your Project → Variables:

```
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/pio-wll
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
ADMIN_EMAIL=admin@pio-wll.qa
NODE_ENV=production
```

---

## MongoDB Atlas Setup (If Needed)

1. Go to: https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster (free M0)
4. Get connection string
5. Add to Railway variables

---

**That's it! Your website will be live in minutes! 🚀**

