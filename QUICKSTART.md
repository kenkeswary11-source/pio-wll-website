# Quick Start Guide - PIO W.L.L Website

## 🚀 Quick Setup (5 Minutes)

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Set Up Environment
```bash
# Copy the example file
cp env.example .env

# Edit .env with your settings (minimum required):
# - MONGODB_URI (local or Atlas)
# - SMTP credentials (for email)
# - ADMIN_EMAIL
```

### Step 3: Start MongoDB
**Option A - Local:**
```bash
# Windows
net start MongoDB

# Mac/Linux
mongod
```

**Option B - MongoDB Atlas (Cloud):**
- Sign up at https://www.mongodb.com/cloud/atlas
- Create free cluster
- Get connection string
- Add to `.env`

### Step 4: Configure Email (Gmail Example)
1. Go to Google Account → Security
2. Enable 2-Step Verification
3. Generate App Password
4. Add to `.env`:
   ```
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-password
   ```

### Step 5: Run the Server
```bash
npm run dev
```

Visit: http://localhost:3000

## ✅ Verify It's Working

1. **Health Check**: http://localhost:3000/api/health
2. **Submit Contact Form**: Fill out and submit the contact form
3. **Check Email**: You should receive confirmation emails
4. **Check Database**: Contact should be saved in MongoDB

## 📝 Minimum .env Configuration

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/pio-wll
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
ADMIN_EMAIL=admin@pio-wll.qa
```

## 🐛 Common Issues

**"Cannot connect to MongoDB"**
- Check if MongoDB is running
- Verify connection string in `.env`

**"Email not sending"**
- Use App Password for Gmail (not regular password)
- Check SMTP settings match your provider

**"Port already in use"**
- Change `PORT` in `.env` to another number (e.g., 3001)

## 📚 Next Steps

- Customize content in `index.html`
- Update colors in `styles.css`
- Add authentication for admin routes
- Deploy to production

For detailed documentation, see [README.md](README.md)

