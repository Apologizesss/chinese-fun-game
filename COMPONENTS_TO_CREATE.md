# 📝 Components To Create - Chinese Fun Game
# รายการคอมโพเนนต์ที่ต้องสร้าง

This file lists all the remaining components you need to create to complete the game.

---

## ✅ Already Created

- ✅ Button.tsx
- ✅ HomeScreen.tsx
- ✅ App.tsx
- ✅ All hooks (useGameState, useTimer, useAudio)
- ✅ All utilities (scoreCalculator, audioHelper, localStorage)
- ✅ All data files (vocabulary, levels)
- ✅ All types (game.types.ts)

---

## 🔨 Components You Need to Create

### 1. LevelSelectScreen.tsx

**Location:** `src/components/Screens/LevelSelectScreen.tsx`

**Purpose:** Display 3 difficulty levels and allow user to select

**Props:**
```typescript
interface LevelSelectScreenProps {
  onSelectLevel: (levelId: number) => void;
  onBack: () => void;
}
```

**Features:**
- Display 3 level cards (Easy, Medium, Hard)
- Show lock icon on locked levels
- Show stars earned on completed levels
- Mobile-first responsive design
- Beautiful Chinese theme
- Back button to home

**Example Code:**
```typescript
import React from 'react';
import { motion } from 'framer-motion';
import Button from '../UI/Button';
import { Lock, Star, ChevronLeft } from 'lucide-react';
import { gameLevels } from '../../data/levels';
import { isLevelUnlocked } from '../../utils/localStorage';

const LevelSelectScreen: React.FC<LevelSelectScreenProps> = ({
  onSelectLevel,
  onBack,
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-400 via-red-500 to-chinese-red p-4 safe-area-top safe-area-bottom">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="fixed top-4 left-4 z-50 bg-white/20 backdrop-blur-sm p-3 rounded-full"
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>

      {/* Title */}
      <motion.h1
        className="text-4xl font-bold text-white text-center mt-16 mb-8 font-thai"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        เลือกระดับความยาก
      </motion.h1>

      {/* Level Cards */}
      <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {gameLevels.map((level, index) => {
          const unlocked = isLevelUnlocked(level.id);
          
          return (
            <motion.div
              key={level.id}
              className={`level-card ${unlocked ? 'level-card-unlocked' : 'level-card-locked'}`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => unlocked && onSelectLevel(level.id)}
            >
              {/* Level Number */}
              <div className="text-6xl font-bold mb-4">
                {unlocked ? `${level.id}` : <Lock className="w-16 h-16 mx-auto text-gray-400" />}
              </div>

              {/* Level Name */}
              <h3 className="text-2xl font-bold mb-2 font-thai">
                {level.nameThai}
              </h3>
              <p className="text-gray-600">{level.name}</p>

              {/* Level Info */}
              <div className="mt-4 space-y-2 text-sm">
                <p>⏱️ {level.timeLimit} วินาที</p>
                <p>❓ {level.questionsCount} คำถาม</p>
              </div>

              {/* Stars (placeholder) */}
              {unlocked && (
                <div className="flex justify-center gap-1 mt-4">
                  {[1, 2, 3].map((star) => (
                    <Star key={star} className="w-6 h-6 text-gray-300" />
                  ))}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default LevelSelectScreen;
```

---

### 2. GameScreen.tsx

**Location:** `src/components/Screens/GameScreen.tsx`

**Purpose:** Main gameplay screen with questions and answers

**Props:**
```typescript
interface GameScreenProps {
  gameState: GameState;
  currentQuestion: Question | null;
  timeRemaining: number;
  isWarning: boolean;
  progress: number;
  onAnswer: (answer: VocabularyWord) => void;
  onPause: () => void;
  onResume: () => void;
  onQuit: () => void;
  playWord: (word: VocabularyWord) => void;
  soundEnabled: boolean;
}
```

**Features:**
- Display current question number
- Show timer (with warning animation when < 10s)
- Display score
- Show lives (hearts)
- Display Chinese character, pinyin, thai, image based on level
- 4 answer buttons
- Audio button to replay pronunciation
- Progress bar
- Pause button
- Dragon animation

**Key Components to Include:**
- Timer display
- Score display
- Lives display
- Question card
- Answer buttons (4 options)
- Progress bar
- Dragon animation
- Audio replay button

---

### 3. ResultScreen.tsx

**Location:** `src/components/Screens/ResultScreen.tsx`

**Purpose:** Show game results with stars, score, and vocabulary review

**Props:**
```typescript
interface ResultScreenProps {
  result: ScoreResult;
  onPlayAgain: () => void;
  onHome: () => void;
  onShare: () => void;
}
```

**Features:**
- Confetti animation
- Star rating (1-3 stars with animation)
- Total score display
- Correct/Wrong answers count
- Time bonus
- Vocabulary review (words answered correctly vs incorrectly)
- Play Again button
- Home button
- Share button

---

### 4. HighScoreScreen.tsx

**Location:** `src/components/Screens/HighScoreScreen.tsx`

**Purpose:** Display high scores leaderboard

**Props:**
```typescript
interface HighScoreScreenProps {
  onBack: () => void;
}
```

**Features:**
- List of top 10 scores
- Show score, stars, level, date
- Back button
- Clear scores button (with confirmation)
- Daily streak display
- Total games played
- Average accuracy

---

### 5. HowToPlayScreen.tsx

**Location:** `src/components/Screens/HowToPlayScreen.tsx`

**Purpose:** Tutorial/instructions screen

**Props:**
```typescript
interface HowToPlayScreenProps {
  onBack: () => void;
  onStartGame: () => void;
}
```

**Features:**
- Game rules explanation (Thai + English)
- Scoring system explanation
- Visual examples
- Start Game button
- Back button

---

### 6. Additional UI Components

#### Modal.tsx
**Location:** `src/components/UI/Modal.tsx`

```typescript
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}
```

#### Card.tsx
**Location:** `src/components/UI/Card.tsx`

```typescript
interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: 'default' | 'chinese' | 'hover';
}
```

#### ProgressBar.tsx
**Location:** `src/components/UI/ProgressBar.tsx`

```typescript
interface ProgressBarProps {
  progress: number; // 0-100
  showPercentage?: boolean;
  color?: string;
  height?: 'sm' | 'md' | 'lg';
}
```

---

### 7. Game Components

#### QuestionCard.tsx
**Location:** `src/components/Game/QuestionCard.tsx`

**Purpose:** Display the question with Chinese character, pinyin, image

```typescript
interface QuestionCardProps {
  word: VocabularyWord;
  showChinese: boolean;
  showPinyin: boolean;
  showThai: boolean;
  showImage: boolean;
  onPlayAudio: () => void;
  soundEnabled: boolean;
}
```

#### AnswerButton.tsx
**Location:** `src/components/Game/AnswerButton.tsx`

**Purpose:** Individual answer option button

```typescript
interface AnswerButtonProps {
  word: VocabularyWord;
  onClick: () => void;
  disabled: boolean;
  isCorrect?: boolean;
  isWrong?: boolean;
  showFeedback: boolean;
}
```

#### Timer.tsx
**Location:** `src/components/Game/Timer.tsx`

**Purpose:** Display countdown timer

```typescript
interface TimerProps {
  timeRemaining: number;
  isWarning: boolean;
}
```

#### ScoreDisplay.tsx
**Location:** `src/components/Game/ScoreDisplay.tsx`

**Purpose:** Display current score with animations

```typescript
interface ScoreDisplayProps {
  score: number;
  combo?: number;
}
```

#### LivesDisplay.tsx
**Location:** `src/components/Game/LivesDisplay.tsx`

**Purpose:** Display hearts for remaining lives

```typescript
interface LivesDisplayProps {
  lives: number;
  maxLives: number;
}
```

---

### 8. Dragon Component

#### DragonAnimation.tsx
**Location:** `src/components/Dragon/DragonAnimation.tsx`

**Purpose:** Animated dragon character

```typescript
interface DragonAnimationProps {
  state: 'idle' | 'flying' | 'happy' | 'sad' | 'celebrating';
  position?: number; // 0-100 for horizontal position
}
```

**Features:**
- Different animation states
- Smooth transitions
- Emoji-based (can be replaced with images later)

---

## 🎨 Styling Guidelines

All components should follow these principles:

### Mobile First
- Start with mobile styles (320px width)
- Use Tailwind responsive breakpoints: `sm:` `md:` `lg:` `xl:`
- Touch targets minimum 48px height

### Tailwind Classes to Use
- Backgrounds: `bg-gradient-chinese`, `bg-gradient-to-br`
- Text: `font-thai`, `font-chinese`, `font-display`
- Spacing: Mobile-first (smaller on mobile, larger on desktop)
- Shadows: `shadow-chinese`, `shadow-gold`
- Rounded: `rounded-xl`, `rounded-2xl`, `rounded-3xl`

### Framer Motion
- Use for all screen transitions
- Animate buttons on tap
- Smooth entrance animations
- Exit animations when leaving screen

### Color Scheme
- Primary Red: `chinese-red`, `chinese-imperial`
- Gold: `gold-400`, `gold-500`
- White cards with colored borders
- Text shadows for depth

---

## 📦 Component Template

Use this template for all new components:

```typescript
// ComponentName.tsx
// คำอธิบายภาษาไทย

import React from 'react';
import { motion } from 'framer-motion';

interface ComponentNameProps {
  // Props here
}

const ComponentName: React.FC<ComponentNameProps> = ({
  // Destructure props
}) => {
  // State and hooks

  // Handlers

  // Animation variants
  const variants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  return (
    <motion.div
      className="container-class mobile-first-styles sm:tablet-styles md:desktop-styles"
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {/* Component content */}
    </motion.div>
  );
};

export default ComponentName;
```

---

## ✅ Testing Checklist

For each component, test:

- [ ] Renders correctly on mobile (375px)
- [ ] Renders correctly on tablet (768px)
- [ ] Renders correctly on desktop (1920px)
- [ ] Touch interactions work (tap, swipe)
- [ ] Animations are smooth
- [ ] No console errors
- [ ] TypeScript has no errors
- [ ] Accessibility (keyboard navigation)
- [ ] Works in Chrome, Safari, Firefox
- [ ] Works in landscape and portrait

---

## 🚀 Creation Order

Recommended order to create components:

1. **UI Components** (Modal, Card, ProgressBar) - Reusable
2. **Game Components** (Timer, ScoreDisplay, LivesDisplay) - Small pieces
3. **QuestionCard & AnswerButton** - Core game elements
4. **GameScreen** - Bring everything together
5. **ResultScreen** - Show results
6. **LevelSelectScreen** - Level selection
7. **HighScoreScreen** - Leaderboard
8. **HowToPlayScreen** - Instructions
9. **DragonAnimation** - Extra flair

---

## 💡 Tips

1. **Start Simple**: Get basic functionality working first, then add animations
2. **Test Often**: Run `npm run dev` and check in browser frequently
3. **Use DevTools**: F12 → Toggle Device Toolbar for mobile testing
4. **Copy Patterns**: Look at HomeScreen.tsx and Button.tsx as examples
5. **One Component at a Time**: Don't try to create everything at once
6. **Placeholder Content**: Use emojis or text as placeholders for images
7. **Console.log**: Debug by logging props and state
8. **TypeScript**: Fix type errors as you go

---

## 🎯 Quick Start

To create a new component quickly:

1. Create the file in the correct location
2. Copy the component template above
3. Define the interface for props
4. Add the JSX structure
5. Add Tailwind styling (mobile-first!)
6. Add Framer Motion animations
7. Import and use in parent component
8. Test in browser

---

## 📞 Need Help?

If you get stuck on any component:

1. Check the existing components for patterns
2. Look at the Tailwind CSS documentation
3. Check Framer Motion examples
4. Use TypeScript autocomplete (Ctrl+Space)
5. Check browser console for errors
6. Simplify first, then enhance

---

## 🎉 You Got This!

Creating React components is like building with LEGO blocks. Start small, test often, and have fun!

**สู้ๆนะ! 加油! You can do it!**

---

Last Updated: 2024