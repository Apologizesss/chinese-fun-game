# 🎯 Quick Reference - Chinese Fun Game

## 🚀 Common Commands

### Development
```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type check
npx tsc --noEmit

# Lint code
npm run lint
```

---

## 📂 Important Files

### Configuration
- `package.json` - Dependencies
- `vite.config.ts` - Build settings
- `tailwind.config.js` - Styling
- `tsconfig.json` - TypeScript

### Game Data
- `src/data/vocabulary.ts` - Words database
- `src/data/levels.ts` - Level configs

### Main Components
- `src/App.tsx` - Main app
- `src/components/Screens/*.tsx` - All screens

### Utilities
- `src/utils/scoreCalculator.ts` - Points logic
- `src/utils/audioHelper.ts` - Sound system
- `src/utils/localStorage.ts` - Save data

---

## 🎮 Game Flow

```
Home → Level Select → Game → Result → (Repeat)
  ↓         ↓          ↓       ↓
High Score  ↓      Pause Menu  ↓
How to Play ↓                  ↓
           Start              Home
```

---

## 📱 Testing URLs

### Local
- Development: `http://localhost:3000`
- Network: `http://YOUR_IP:3000`

### Production
- Vercel: `https://[project-name].vercel.app`
- Netlify: `https://[project-name].netlify.app`

---

## 🎨 Key Colors

```css
Chinese Red: #C8102E
Gold: #FFD700
Imperial Red: #8B0000
Lantern: #FF6B6B
Jade: #00A86B
```

---

## 📊 Game Constants

```typescript
Lives: 3 hearts
Time: 60 seconds
Questions: 10 per level
Base Points: +10 (correct)
Quick Bonus: +5 (<5 seconds)
Wrong Penalty: -3
Combo: 3+ correct = 2x points
```

---

## 🔧 Quick Fixes

### Port in Use
```bash
npx kill-port 3000
```

### Clear Cache
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Fix Types
```bash
npx tsc --noEmit
```

### Restart Dev Server
```bash
Ctrl+C (stop)
npm run dev (start)
```

---

## 📝 Add New Vocabulary

Edit `src/data/vocabulary.ts`:

```typescript
{
  id: 'new_1',
  chinese: '新词',
  pinyin: 'xīn cí',
  thai: 'คำใหม่',
  english: 'new word',
  category: 'basic',
  imageUrl: '/images/basic/newword.png',
}
```

---

## 🎯 Adjust Difficulty

Edit `src/types/game.types.ts`:

```typescript
export const INITIAL_LIVES = 3;
export const QUESTIONS_PER_LEVEL = 10;
export const BASE_POINTS = 10;
export const QUICK_ANSWER_TIME = 5;
```

---

## 🌐 Deploy

### Vercel
```bash
npm run build
vercel --prod
```

### Netlify
```bash
npm run build
netlify deploy --prod --dir=dist
```

### GitHub Pages
```bash
npm run deploy
```

---

## 🐛 Debug

### Check Console
```
F12 → Console Tab
```

### Check Network
```
F12 → Network Tab
```

### Mobile Testing
```
F12 → Toggle Device Toolbar
Select: iPhone SE / iPad
```

---

## 📦 File Locations

### Add Images
```
public/images/
  ├── numbers/
  ├── family/
  ├── colors/
  ├── animals/
  └── food/
```

### Add Sounds
```
public/sounds/
  ├── correct.mp3
  ├── wrong.mp3
  ├── click.mp3
  └── complete.mp3
```

---

## 🎨 Tailwind Classes

### Common
```css
bg-gradient-chinese
text-chinese-red
font-thai
font-chinese
rounded-xl
shadow-chinese
```

### Mobile First
```css
text-base          /* Mobile */
sm:text-lg         /* Tablet */
md:text-xl         /* Desktop */
lg:text-2xl        /* Large */
```

---

## ⌨️ Keyboard Shortcuts

### VS Code
- `Ctrl+P` - Quick open file
- `Ctrl+Shift+F` - Search in files
- `Ctrl+` - Toggle terminal
- `F5` - Start debugging

### Browser
- `F12` - Developer tools
- `Ctrl+Shift+R` - Hard reload
- `Ctrl+Shift+M` - Toggle device toolbar
- `Ctrl+Shift+I` - Inspect element

---

## 📞 Help Resources

### Documentation
- README.md - Full docs
- INSTALLATION_GUIDE.md - Setup
- GETTING_STARTED.md - Quick start
- COMPONENTS_TO_CREATE.md - Specs

### Online
- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript](https://typescriptlang.org)
- [Vite](https://vitejs.dev)

---

## ✅ Pre-Deploy Checklist

- [ ] `npm run build` succeeds
- [ ] No TypeScript errors
- [ ] No console errors
- [ ] Game starts correctly
- [ ] Can play full game
- [ ] Scores are saved
- [ ] Mobile responsive
- [ ] Sounds work
- [ ] All screens accessible

---

## 🎯 Project Status

**Status:** ✅ READY TO RUN
**Version:** 1.0.0
**Last Updated:** 2024

### Components
- [x] HomeScreen
- [x] LevelSelectScreen
- [x] GameScreen
- [x] ResultScreen
- [x] HighScoreScreen
- [x] HowToPlayScreen

### Features
- [x] 50+ vocabulary words
- [x] 3 difficulty levels
- [x] Score system
- [x] Timer system
- [x] Lives system
- [x] Audio pronunciation
- [x] Progress saving
- [x] Mobile responsive

---

## 🚀 Ready to Run!

```bash
npm install
npm run dev
```

**Open:** http://localhost:3000

**Enjoy!** 🎉🐉

---

Made with ❤️ for language learners