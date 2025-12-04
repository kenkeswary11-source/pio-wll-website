# 🌐 Share Website with Client - Quick Guide

## ✅ Your Server is Running!
Your website is currently running on: **http://localhost:3000**

## 🚀 Option 1: Use the Tunnel Script (Easiest)

I've created a script for you! Just run:

```bash
start-tunnel.bat
```

This will:
1. Create a public URL (like `https://xxxxx.loca.lt`)
2. Display it on screen
3. **Copy that URL and share it with your client!**

**To stop:** Press `Ctrl+C`

---

## 🚀 Option 2: Manual Tunnel (Alternative)

Open a **NEW** terminal/command prompt and run:

```bash
npx -y localtunnel --port 3000
```

You'll see output like:
```
your url is: https://random-name.loca.lt
```

**Copy that URL and share it with your client!**

---

## 📋 What to Share with Client

1. **The public URL** (from tunnel)
2. **Instructions:**
   - "Please open this link in your browser"
   - "You can test the contact form and resume upload"
   - "Let me know if you see any issues"

---

## ⚠️ Important Notes

- **Tunnel URLs are temporary** - They work as long as the tunnel is running
- **Keep the terminal open** - Closing it stops the tunnel
- **For permanent URL** - Deploy to Railway/Render (see SHARE_WEBSITE.md)

---

## 🎯 Quick Steps Right Now:

1. **Open a NEW terminal window**
2. **Navigate to project folder:**
   ```bash
   cd "C:\Users\riyab\Desktop\Elite Edge For Facility Management Service"
   ```
3. **Run the tunnel:**
   ```bash
   start-tunnel.bat
   ```
4. **Copy the URL shown** (e.g., `https://xxxxx.loca.lt`)
5. **Share with client!**

---

## 🔄 If Tunnel Stops Working

Just run `start-tunnel.bat` again to get a new URL.

---

**Your website is ready to share! 🎉**

