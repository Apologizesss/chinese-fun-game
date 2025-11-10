# 🐉 Chinese Fun Game - เกมเรียนภาษาจีนสนุกๆ

<div align="center">
  <h3>🎮 Mobile-First Chinese Language Learning Game</h3>
  <p>เกมเรียนรู้ภาษาจีนที่ออกแบบมาสำหรับมือถือเป็นหลัก พร้อมมังกรน้อยและบรรยากาศวัฒนธรรมจีน</p>
  
  <p>
    <img src="https://img.shields.io/badge/React-18.2.0-61dafb?logo=react" alt="React" />
    <img src="https://img.shields.io/badge/TypeScript-5.2.2-3178c6?logo=typescript" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-3.3.6-38bdf8?logo=tailwind-css" alt="Tailwind" />
    <img src="https://img.shields.io/badge/Vite-5.0.8-646cff?logo=vite" alt="Vite" />
  </p>
</div>

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Development](#-development)
- [Game Structure](#-game-structure)
- [Deployment](#-deployment)
- [File Structure](#-file-structure)
- [Customization](#-customization)
- [Troubleshooting](#-troubleshooting)

---

## ✨ Features

### 🎯 Core Features
- ✅ **3 Difficulty Levels** - Easy, Medium, Hard with progressive unlock
- ✅ **50+ Vocabulary Words** - Numbers, Family, Colors, Greetings, Animals, Food, Body Parts
- ✅ **Mobile-First Design** - Optimized for touch interaction
- ✅ **Chinese Pronunciation** - Web Speech API with auto-play
- ✅ **Progress Tracking** - LocalStorage for persistent data
- ✅ **Score System** - Points, combos, time bonus
- ✅ **Lives System** - 3 hearts per game
- ✅ **Star Rating** - 1-3 stars based on performance
- ✅ **High Score Board** - Track your best scores
- ✅ **Responsive Design** - Works on all devices

### 🎨 Visual Features
- 🐉 Animated dragon character
- 🎊 Confetti effects on level completion
- 🌟 Smooth transitions and animations
- 🎨 Chinese cultural theme (Red & Gold)
- 📱 Touch-friendly UI elements (48px+ buttons)
- 🌈 Beautiful gradient backgrounds

### 🎮 Game Mechanics
- ⏱️ 60-second timer per level
- 🎯 10 questions per level
- ✅ +10 points for correct answer
- ⚡ +5 bonus for quick answer (<5s)
- ❌ -3 points for wrong answer
- 🔥 Combo system (3+ correct = 2x multiplier)
- ⏰ Time bonus at end of level

---

## 🛠 Tech Stack

| Technology | Purpose | Version |
|------------|---------|---------|
| **React** | UI Framework | 18.2.0 |
| **TypeScript** | Type Safety | 5.2.2 |
| **Vite** | Build Tool | 5.0.8 |
| **Tailwind CSS** | Styling | 3.3.6 |
| **Framer Motion** | Animations | 10.16.4 |
| **Lucide React** | Icons | 0.294.0 |
| **Web Speech API** | Chinese Pronunciation | Native |

---

## 📦 Prerequisites

Before you begin, ensure you have installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn** or **pnpm**
- **Git** (optional) - [Download](https://git-scm.com/)

Check your versions:
```bash
node --version  # Should be v18.0.0 or higher
npm --version   # Should be 9.0.0 or higher
```

---

## 🚀 Installation

### Step 1: Navigate to Project Directory
```bash
cd D:\J3k\chinese-fun-game
```

### Step 2: Install Dependencies
```bash
npm install
```

Or using yarn:
```bash
yarn install
```

Or using pnpm:
```bash
pnpm install
```

### Step 3: Verify Installation
```bash
npm list
```

---

## 💻 Development

### Start Development Server
```bash
npm run dev
```

The app will open at `http://localhost:3000`

### Build for Production
```bash
npm run build
```

Output will be in the `dist/` folder.

### Preview Production Build
```bash
npm run preview
```

### Type Checking
```bash
npx tsc --noEmit
```

### Linting
```bash
npm run lint
```

---

## 🎮 Game Structure

### Screen Flow
```
Home Screen
    ↓
Level Select Screen
    ↓
Game Screen (10 questions)
    ↓
Result Screen
    ↓
[Play Again] → Level Select
[Home] → Home Screen
```

### Difficulty Levels

#### 🟢 Level 1: Easy (ง่าย)
- Shows: Chinese + Pinyin + Thai + Image
- 10 questions
- 60 seconds
- Unlocked by default

#### 🟡 Level 2: Medium (กลาง)
- Shows: Chinese + Pinyin + Image
- 10 questions
- 60 seconds
- Unlocked after getting 2+ stars in Level 1

#### 🔴 Level 3: Hard (ยาก)
- Shows: Chinese + Image + Audio only
- 10 questions
- 60 seconds
- Unlocked after getting 2+ stars in Level 2

### Scoring System

| Action | Points |
|--------|--------|
| Correct Answer | +10 |
| Quick Answer (<5s) | +5 bonus |
| Wrong Answer | -3 |
| 3+ Combo | 2x multiplier |
| Time Remaining | seconds × 0.5 |

### Star Rating
- ⭐ 1 Star: 0-59% score
- ⭐⭐ 2 Stars: 60-84% score
- ⭐⭐⭐ 3 Stars: 85-100% score

---

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. **Install Vercel CLI**
```bash
npm i -g vercel
```

2. **Login to Vercel**
```bash
vercel login
```

3. **Deploy**
```bash
npm run build
vercel --prod
```

4. **Or use Vercel Dashboard**
   - Go to [vercel.com](https://vercel.com)
   - Import Git repository
   - Set build command: `npm run build`
   - Set output directory: `dist`
   - Deploy!

### Deploy to Netlify

1. **Install Netlify CLI**
```bash
npm i -g netlify-cli
```

2. **Build the project**
```bash
npm run build
```

3. **Deploy**
```bash
netlify deploy --prod --dir=dist
```

4. **Or use Netlify Dashboard**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop `dist` folder
   - Done!

### Deploy to GitHub Pages

1. **Install gh-pages**
```bash
npm install --save-dev gh-pages
```

2. **Add to package.json**
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  },
  "homepage": "https://yourusername.github.io/chinese-fun-game"
}
```

3. **Update vite.config.ts**
```typescript
export default defineConfig({
  base: '/chinese-fun-game/',
  // ... rest of config
});
```

4. **Deploy**
```bash
npm run deploy
```

---

## 📁 File Structure

```
chinese-fun-game/
├── public/                      # Static assets
│   ├── images/                  # Game images
│   │   ├── numbers/            # Number images (1-10)
│   │   ├── family/             # Family member images
│   │   ├── colors/             # Color images
│   │   ├── greetings/          # Greeting images
│   │   ├── animals/            # Animal images
│   │   ├── food/               # Food images
│   │   └── body/               # Body part images
│   ├── sounds/                  # Sound effects (optional)
│   │   ├── correct.mp3
│   │   ├── wrong.mp3
│   │   ├── click.mp3
│   │   └── complete.mp3
│   └── music/                   # Background music (optional)
│       └── background.mp3
│
├── src/
│   ├── components/
│   │   ├── UI/                 # Reusable UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Card.tsx
│   │   │   └── ProgressBar.tsx
│   │   ├── Game/               # Game-specific components
│   │   │   ├── QuestionCard.tsx
│   │   │   ├── AnswerButton.tsx
│   │   │   ├── Timer.tsx
│   │   │   ├── ScoreDisplay.tsx
│   │   │   └── LivesDisplay.tsx
│   │   ├── Dragon/             # Dragon animation
│   │   │   └── DragonAnimation.tsx
│   │   └── Screens/            # Main screens
│   │       ├── HomeScreen.tsx
│   │       ├── LevelSelectScreen.tsx
│   │       ├── GameScreen.tsx
│   │       ├── ResultScreen.tsx
│   │       ├── HighScoreScreen.tsx
│   │       └── HowToPlayScreen.tsx
│   │
│   ├── data/
│   │   ├── vocabulary.ts       # Vocabulary database
│   │   └── levels.ts           # Level configurations
│   │
│   ├── hooks/
│   │   ├── useGameState.ts     # Game state management
│   │   ├── useTimer.ts         # Timer logic
│   │   └── useAudio.ts         # Audio management
│   │
│   ├── types/
│   │   └── game.types.ts       # TypeScript definitions
│   │
│   ├── utils/
│   │   ├── scoreCalculator.ts  # Score calculation
│   │   ├── audioHelper.ts      # Audio utilities
│   │   └── localStorage.ts     # Data persistence
│   │
│   ├── App.tsx                 # Main app component
│   ├── main.tsx                # Entry point
│   └── index.css               # Global styles
│
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.ts
└── README.md
```

---

## 🎨 Customization

### Adding New Vocabulary

Edit `src/data/vocabulary.ts`:

```typescript
{
  id: 'your_id',
  chinese: '你的字',
  pinyin: 'nǐ de zì',
  thai: 'คำไทย',
  english: 'English',
  category: 'basic',
  imageUrl: '/images/basic/yourword.png',
}
```

### Changing Theme Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  chinese: {
    red: '#C8102E',      // Main red color
    gold: '#FFD700',     // Gold accent
    // Add your colors...
  }
}
```

### Adjusting Game Settings

Edit `src/types/game.types.ts`:

```typescript
export const INITIAL_LIVES = 3;           // Change lives
export const QUESTIONS_PER_LEVEL = 10;    // Change questions
export const BASE_POINTS = 10;            // Change points
export const QUICK_ANSWER_TIME = 5;       // Change quick time
```

### Adding Sound Effects

1. Add MP3 files to `public/sounds/`
2. Update `src/utils/audioHelper.ts`:

```typescript
export enum SoundEffect {
  YOUR_SOUND = 'your_sound',
}
```

---

## 🐛 Troubleshooting

### Issue: Dependencies not installing
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Issue: Port 3000 already in use
```bash
# Kill the process on port 3000
npx kill-port 3000

# Or change the port in vite.config.ts
server: {
  port: 3001,
}
```

### Issue: TypeScript errors
```bash
# Regenerate types
npx tsc --noEmit

# Or disable strict mode temporarily in tsconfig.json
{
  "compilerOptions": {
    "strict": false
  }
}
```

### Issue: Web Speech API not working
- Make sure you're using HTTPS (required for production)
- Check browser compatibility (Chrome, Edge, Safari work best)
- Some browsers require user interaction first

### Issue: Images not loading
- Check that images are in `public/images/` folder
- Verify image paths in vocabulary.ts
- Use placeholder emoji if images are missing

---

## 📱 Mobile Testing

### Test on Real Device

1. **Get your local IP:**
```bash
ipconfig  # Windows
ifconfig  # Mac/Linux
```

2. **Update vite.config.ts:**
```typescript
server: {
  host: '0.0.0.0',
  port: 3000,
}
```

3. **Access from mobile:**
```
http://YOUR_IP:3000
```

### Test Responsive Design in Browser

- Chrome DevTools (F12) → Toggle Device Toolbar
- Test different screen sizes:
  - Mobile: 375px × 667px (iPhone SE)
  - Tablet: 768px × 1024px (iPad)
  - Desktop: 1920px × 1080px

---

## 🎯 Performance Optimization

### Image Optimization
```bash
# Install sharp for image optimization
npm install --save-dev vite-plugin-image-optimizer

# Add to vite.config.ts
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer';

plugins: [
  react(),
  ViteImageOptimizer(),
]
```

### Code Splitting
Already implemented in `vite.config.ts`:
```typescript
rollupOptions: {
  output: {
    manualChunks: {
      'react-vendor': ['react', 'react-dom'],
      'animation-vendor': ['framer-motion'],
    },
  },
},
```

### Lazy Loading Components
```typescript
const GameScreen = lazy(() => import('./components/Screens/GameScreen'));
```

---

## 🌟 Credits

- **Design Inspiration:** Chinese cultural elements and traditional games
- **Fonts:** 
  - Noto Sans SC (Chinese)
  - Noto Sans Thai (Thai)
  - Poppins (English)
- **Icons:** Lucide React
- **Animations:** Framer Motion

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📞 Support

If you have any questions or need help:

1. Check the [Troubleshooting](#-troubleshooting) section
2. Open an issue on GitHub
3. Contact the developer

---

## 🎉 Enjoy Learning Chinese!

**สนุกกับการเรียนภาษาจีน! 学习愉快!**

Made with ❤️ for language learners everywhere 🌏

---

## 📝 TODO / Future Features

- [ ] Add more vocabulary categories
- [ ] Implement user authentication
- [ ] Add multiplayer mode
- [ ] Create achievement system
- [ ] Add stroke order animation
- [ ] Implement spaced repetition
- [ ] Add Chinese character writing practice
- [ ] Create vocabulary flashcard mode
- [ ] Add voice recognition for pronunciation
- [ ] Implement progress charts
- [ ] Add daily challenges
- [ ] Create leaderboard with backend
- [ ] Add more languages (Korean, Japanese)
- [ ] Implement PWA for offline play
- [ ] Add dark mode
- [ ] Create tutorial mode

---

<div align="center">
  <p>⭐ Star this project if you find it helpful!</p>
  <p>Made with React + TypeScript + Tailwind CSS</p>
</div>