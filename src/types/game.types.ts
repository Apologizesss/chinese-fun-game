// Game Type Definitions for Chinese Fun Game

export interface VocabularyWord {
  id: string;
  chinese: string;
  pinyin: string;
  thai: string;
  english: string;
  category: Category;
  audioUrl?: string;
  imageUrl?: string;
}

export type Category =
  | "numbers"
  | "family"
  | "colors"
  | "greetings"
  | "animals"
  | "food"
  | "body"
  | "basic";

export type Difficulty = "easy" | "medium" | "hard";

export interface GameLevel {
  id: number;
  name: string;
  nameThai: string;
  difficulty: Difficulty;
  questionsCount: number;
  timeLimit: number;
  unlocked: boolean;
  showChinese: boolean;
  showPinyin: boolean;
  showThai: boolean;
  showImage: boolean;
  audioOnly: boolean;
}

export interface Question {
  id: string;
  word: VocabularyWord;
  options: VocabularyWord[];
  correctAnswer: VocabularyWord;
  startTime: number;
}

export interface Answer {
  questionId: string;
  selectedWord: VocabularyWord;
  correctWord: VocabularyWord;
  isCorrect: boolean;
  timeSpent: number;
  points: number;
}

export interface GameState {
  currentScreen: Screen;
  currentLevel: number | null;
  currentQuestion: number;
  questions: Question[];
  answers: Answer[];
  score: number;
  lives: number;
  timeRemaining: number;
  combo: number;
  isPaused: boolean;
  isPlaying: boolean;
  soundEnabled: boolean;
  musicEnabled: boolean;
}

export type Screen =
  | "home"
  | "levelSelect"
  | "howToPlay"
  | "game"
  | "result"
  | "highScore"
  | "modeSelect"
  | "boardGame";

export type GameMode = "quiz" | "boardGame";

export interface ScoreResult {
  totalScore: number;
  correctAnswers: number;
  wrongAnswers: number;
  timeBonus: number;
  comboBonus: number;
  stars: number;
  level: number;
  answers: Answer[];
  date: number;
}

export interface HighScore {
  id: string;
  playerName: string;
  score: number;
  level: number;
  stars: number;
  date: number;
  accuracy: number;
}

export interface UserProgress {
  totalGamesPlayed: number;
  totalScore: number;
  highestScore: number;
  levelsUnlocked: number[];
  wordsLearned: string[];
  achievements: Achievement[];
  dailyStreak: number;
  lastPlayedDate: number;
  totalCorrectAnswers: number;
  totalWrongAnswers: number;
}

export interface Achievement {
  id: string;
  title: string;
  titleThai: string;
  description: string;
  descriptionThai: string;
  icon: string;
  unlocked: boolean;
  unlockedDate?: number;
  progress?: number;
  target?: number;
}

export interface GameSettings {
  soundEnabled: boolean;
  musicEnabled: boolean;
  vibrationEnabled: boolean;
  difficulty: Difficulty;
  language: "thai" | "english";
}

export interface AnimationState {
  dragonState: "idle" | "flying" | "happy" | "sad" | "celebrating";
  showConfetti: boolean;
  currentAnimation: string | null;
}

export interface TimerState {
  timeRemaining: number;
  isRunning: boolean;
  isPaused: boolean;
  startTime: number;
}

export interface AudioState {
  currentAudio: HTMLAudioElement | null;
  isPlaying: boolean;
  volume: number;
}

// Utility Types
export type GameAction =
  | { type: "START_GAME"; payload: { level: number } }
  | {
      type: "ANSWER_QUESTION";
      payload: { answer: VocabularyWord; timeSpent: number };
    }
  | { type: "NEXT_QUESTION" }
  | { type: "PAUSE_GAME" }
  | { type: "RESUME_GAME" }
  | { type: "END_GAME" }
  | { type: "RESET_GAME" }
  | { type: "UPDATE_SCORE"; payload: { points: number } }
  | { type: "UPDATE_LIVES"; payload: { lives: number } }
  | { type: "UPDATE_COMBO"; payload: { combo: number } }
  | { type: "UPDATE_TIME"; payload: { time: number } }
  | { type: "TOGGLE_SOUND" }
  | { type: "TOGGLE_MUSIC" }
  | { type: "CHANGE_SCREEN"; payload: { screen: Screen } };

export interface GameContextType {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
  startGame: (level: number) => void;
  answerQuestion: (answer: VocabularyWord, timeSpent: number) => void;
  nextQuestion: () => void;
  endGame: () => void;
  resetGame: () => void;
  toggleSound: () => void;
  toggleMusic: () => void;
  changeScreen: (screen: Screen) => void;
}

// Constants
export const INITIAL_LIVES = 3;
export const QUESTIONS_PER_LEVEL = 10;
export const BASE_POINTS = 10;
export const QUICK_ANSWER_BONUS = 5;
export const QUICK_ANSWER_TIME = 5; // seconds
export const WRONG_ANSWER_PENALTY = -3;
export const COMBO_THRESHOLD = 3;
export const COMBO_MULTIPLIER = 2;
export const TIME_BONUS_MULTIPLIER = 0.5;

// Star Rating Thresholds
export const STAR_THRESHOLDS = {
  ONE_STAR: 0,
  TWO_STARS: 60,
  THREE_STARS: 85,
} as const;

export const LEVEL_TIME_LIMITS = {
  easy: 60,
  medium: 60,
  hard: 60,
} as const;

// Board Game Types
export type TileType =
  | "start"
  | "finish"
  | "treasure" // หีบสมบัติ - bonus points
  | "pirate" // เรือโจรสลัด - quiz challenge
  | "map" // แผนที่ - skip ahead
  | "volcano" // ภูเขาไฟ - go back
  | "turtle" // เต่า - miss a turn
  | "pufferfish" // ปลาปักเป้า - penalty
  | "question" // คำถาม - normal quiz
  | "lucky" // โชคดี - random bonus
  | "normal"; // ช่องธรรมดา

export interface BoardTile {
  id: number;
  type: TileType;
  position: { x: number; y: number };
  icon: string;
  title: string;
  titleThai: string;
  description: string;
  descriptionThai: string;
  effect?: TileEffect;
}

export interface TileEffect {
  type: "move" | "points" | "skip" | "penalty" | "question" | "bonus";
  value: number;
  requiresQuestion?: boolean;
  question?: Question;
}

export interface BoardGameState {
  currentTile: number;
  totalTiles: number;
  diceValue: number;
  isRolling: boolean;
  canRoll: boolean;
  skipTurns: number;
  score: number;
  questionsAnswered: number;
  correctAnswers: number;
  treasuresCollected: number;
  isMoving: boolean;
  gameMode: GameMode;
  level: number;
  isFinished: boolean;
}

export interface DiceState {
  value: number;
  isRolling: boolean;
  rollCount: number;
}

export interface BoardGameResult {
  totalScore: number;
  questionsAnswered: number;
  correctAnswers: number;
  treasuresCollected: number;
  turnsUsed: number;
  tilesReached: number;
  stars: number;
  level: number;
  date: number;
  completed: boolean;
}
