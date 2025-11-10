# 🚀 Installation Guide - Chinese Fun Game
# คู่มือการติดตั้งเกมภาษาจีนสนุกๆ

## 📋 Quick Start (5 Minutes)

Follow these steps to get the game running on your computer:

---

## Step 1: Install Node.js

### Windows:
1. Go to https://nodejs.org/
2. Download the **LTS version** (recommended)
3. Run the installer
4. Follow the installation wizard
5. Restart your computer

### Mac:
```bash
# Using Homebrew
brew install node

# Or download from https://nodejs.org/
```

### Linux:
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install nodejs npm

# Or use nvm (recommended)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install --lts
```

**Verify Installation:**
```bash
node --version  # Should show v18.x.x or higher
npm --version   # Should show 9.x.x or higher
```

---

## Step 2: Navigate to Project

Open Terminal/Command Prompt and run:

```bash
cd D:\J3k\chinese-fun-game
```

Or if you're on Mac/Linux and the project is in a different location:
```bash
cd /path/to/chinese-fun-game
```

---

## Step 3: Install Dependencies

This will download all required packages (React, Tailwind, etc.):

```bash
npm install
```

⏱️ This may take 2-5 minutes depending on your internet speed.

**If you see errors, try:**
```bash
npm install --legacy-peer-deps
```

---

## Step 4: Start Development Server

```bash
npm run dev
```

You should see output like:
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

---

## Step 5: Open in Browser

The game will automatically open in your default browser at:
```
http://localhost:3000
```

If it doesn't open automatically, copy the URL and paste it into your browser.

---

## 🎮 You're Ready to Play!

The game should now be running. You'll see:
- 🐉 Dragon animation on home screen
- 🎮 "เริ่มเกม" (Start Game) button
- 🏆 "คะแนนสูงสุด" (High Score) button
- ❓ "วิธีเล่น" (How to Play) button

---

## 📱 Test on Mobile Device

To test the game on your phone:

### Step 1: Find Your Computer's IP Address

**Windows:**
```bash
ipconfig
```
Look for "IPv4 Address" (e.g., 192.168.1.100)

**Mac/Linux:**
```bash
ifconfig
```
Look for "inet" address (e.g., 192.168.1.100)

### Step 2: Update Vite Config

The vite.config.ts is already configured with:
```typescript
server: {
  port: 3000,
  open: true,
}
```

Add `host: '0.0.0.0'` to expose the server:
```typescript
server: {
  host: '0.0.0.0',
  port: 3000,
  open: true,
}
```

### Step 3: Restart Server

Stop the server (Ctrl+C) and run:
```bash
npm run dev
```

### Step 4: Access from Phone

Make sure your phone is on the same WiFi network, then open:
```
http://YOUR_IP_ADDRESS:3000
```

Example: `http://192.168.1.100:3000`

---

## 🏗️ Build for Production

When you're ready to deploy:

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

**Preview the production build:**
```bash
npm run preview
```

---

## 🚀 Deploy to Vercel (Free Hosting)

### Method 1: Using Vercel Dashboard (Easiest)

1. Go to https://vercel.com
2. Sign up with GitHub/GitLab/Bitbucket
3. Click "Add New..." → "Project"
4. Import your Git repository
5. Vercel will auto-detect Vite settings
6. Click "Deploy"
7. Done! Your game is live 🎉

### Method 2: Using Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Build the project
npm run build

# Deploy
vercel --prod
```

Your game will be live at: `https://your-project-name.vercel.app`

---

## 🌐 Deploy to Netlify (Alternative)

### Method 1: Drag & Drop (Easiest)

1. Build the project:
   ```bash
   npm run build
   ```
2. Go to https://app.netlify.com/drop
3. Drag the `dist` folder into the browser
4. Done! 🎉

### Method 2: Using Netlify CLI

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build
npm run build

# Deploy
netlify deploy --prod --dir=dist
```

---

## ❌ Common Issues & Solutions

### Issue 1: "npm: command not found"

**Solution:** Node.js is not installed or not in PATH.
- Reinstall Node.js
- Restart your terminal
- On Windows, restart your computer

### Issue 2: "EACCES permission denied"

**Solution (Mac/Linux):**
```bash
sudo chown -R $USER /usr/local/lib/node_modules
```

**Or use nvm instead of sudo**

### Issue 3: "Port 3000 is already in use"

**Solution:**
```bash
# Kill the process on port 3000
npx kill-port 3000

# Or use a different port in vite.config.ts
```

### Issue 4: Dependencies not installing

**Solution:**
```bash
# Clear cache
npm cache clean --force

# Delete node_modules
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Issue 5: TypeScript errors

**Solution:**
```bash
# Check TypeScript version
npx tsc --version

# Regenerate types
npx tsc --noEmit
```

### Issue 6: Blank white screen

**Solution:**
1. Check browser console (F12)
2. Make sure all components are created (see COMPONENTS_TO_CREATE.md)
3. Check for JavaScript errors
4. Try clearing browser cache (Ctrl+Shift+R)

### Issue 7: Web Speech API not working

**Solution:**
- Use Chrome, Edge, or Safari (best support)
- HTTPS is required in production
- Some browsers need user interaction first
- Check browser console for errors

---

## 🔧 Development Tips

### Hot Module Replacement (HMR)

Vite supports HMR - your changes will appear instantly without refreshing!

Just edit any file and save. The browser will update automatically.

### VS Code Extensions (Recommended)

Install these for better development experience:
- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- TypeScript Vue Plugin (Volar)
- Prettier - Code formatter
- ESLint

### Browser DevTools

**Mobile Testing in Chrome:**
1. Press F12
2. Click device icon (Toggle Device Toolbar)
3. Select device (iPhone SE, iPad, etc.)
4. Test responsiveness

---

## 📦 Project Structure Overview

```
chinese-fun-game/
├── src/
│   ├── components/       # React components
│   ├── data/            # Vocabulary & levels
│   ├── hooks/           # Custom React hooks
│   ├── types/           # TypeScript types
│   ├── utils/           # Helper functions
│   ├── App.tsx          # Main app
│   └── index.css        # Global styles
├── public/              # Static files
├── package.json         # Dependencies
└── vite.config.ts       # Vite configuration
```

---

## 🎯 Next Steps

After installation:

1. **Read the README.md** - Full documentation
2. **Check COMPONENTS_TO_CREATE.md** - List of components to build
3. **Customize vocabulary** - Edit `src/data/vocabulary.ts`
4. **Add images** - Put images in `public/images/`
5. **Test on mobile** - Use the mobile testing guide above
6. **Deploy** - Choose Vercel or Netlify

---

## 📞 Need Help?

If you're stuck:

1. Check the error message carefully
2. Search for the error on Google/Stack Overflow
3. Check the troubleshooting section in README.md
4. Ask in GitHub issues
5. Check browser console (F12) for errors

---

## ✅ Verification Checklist

Before deploying, make sure:

- [ ] `npm install` completed without errors
- [ ] `npm run dev` starts the server
- [ ] Game loads in browser
- [ ] You can navigate between screens
- [ ] Sound works (click sound toggle)
- [ ] Timer counts down
- [ ] Answering questions works
- [ ] Score is calculated correctly
- [ ] Game ends properly
- [ ] Results screen shows
- [ ] High scores are saved
- [ ] Works on mobile (responsive)

---

## 🎉 Congratulations!

You've successfully installed Chinese Fun Game!

**Start coding and have fun! 学习愉快！ สนุกกับการเขียนโค้ด!**

---

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Vite Guide](https://vitejs.dev/guide/)
- [Framer Motion Docs](https://www.framer.com/motion/)

---

Last Updated: 2024