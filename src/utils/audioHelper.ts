// Audio Helper Utility
// ฟังก์ชันช่วยเหลือสำหรับระบบเสียง

import { VocabularyWord } from '../types/game.types';

/**
 * Text-to-Speech using Web Speech API
 * แปลงข้อความเป็นเสียงโดยใช้ Web Speech API
 */
export const speakChinese = (text: string, rate: number = 0.9): void => {
  if (!('speechSynthesis' in window)) {
    console.warn('Speech synthesis not supported in this browser');
    return;
  }

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'zh-CN'; // Chinese (Simplified)
  utterance.rate = rate; // Speaking rate
  utterance.pitch = 1.0;
  utterance.volume = 1.0;

  // Try to find a Chinese voice
  const voices = window.speechSynthesis.getVoices();
  const chineseVoice = voices.find(
    (voice) =>
      voice.lang.includes('zh-CN') ||
      voice.lang.includes('zh-Hans') ||
      voice.lang.includes('cmn')
  );

  if (chineseVoice) {
    utterance.voice = chineseVoice;
  }

  window.speechSynthesis.speak(utterance);
};

/**
 * Speak vocabulary word
 * อ่านคำศัพท์
 */
export const speakWord = (word: VocabularyWord): void => {
  speakChinese(word.chinese);
};

/**
 * Load voices (required for some browsers)
 * โหลดเสียงต่างๆ (จำเป็นสำหรับบางเบราว์เซอร์)
 */
export const loadVoices = (): Promise<SpeechSynthesisVoice[]> => {
  return new Promise((resolve) => {
    let voices = window.speechSynthesis.getVoices();

    if (voices.length > 0) {
      resolve(voices);
      return;
    }

    window.speechSynthesis.onvoiceschanged = () => {
      voices = window.speechSynthesis.getVoices();
      resolve(voices);
    };
  });
};

/**
 * Play sound effect
 * เล่นเสียงเอฟเฟกต์
 */
export const playSound = (soundName: string, volume: number = 1.0): void => {
  const audio = new Audio(`/sounds/${soundName}.mp3`);
  audio.volume = volume;
  audio.play().catch((error) => {
    console.warn('Error playing sound:', error);
  });
};

/**
 * Sound effects enum
 * รายการเสียงเอฟเฟกต์
 */
export enum SoundEffect {
  CORRECT = 'correct',
  WRONG = 'wrong',
  BUTTON_CLICK = 'click',
  LEVEL_COMPLETE = 'complete',
  GAME_OVER = 'gameover',
  STAR = 'star',
  COMBO = 'combo',
  TICK = 'tick',
  DRAGON_FLY = 'dragon_fly',
  DRAGON_HAPPY = 'dragon_happy',
  DRAGON_SAD = 'dragon_sad',
}

/**
 * Play correct answer sound
 * เล่นเสียงตอบถูก
 */
export const playCorrectSound = (): void => {
  playSound(SoundEffect.CORRECT, 0.7);
};

/**
 * Play wrong answer sound
 * เล่นเสียงตอบผิด
 */
export const playWrongSound = (): void => {
  playSound(SoundEffect.WRONG, 0.7);
};

/**
 * Play button click sound
 * เล่นเสียงคลิกปุ่ม
 */
export const playClickSound = (): void => {
  playSound(SoundEffect.BUTTON_CLICK, 0.5);
};

/**
 * Play level complete sound
 * เล่นเสียงผ่านด่าน
 */
export const playLevelCompleteSound = (): void => {
  playSound(SoundEffect.LEVEL_COMPLETE, 0.8);
};

/**
 * Play combo sound
 * เล่นเสียงคอมโบ
 */
export const playComboSound = (): void => {
  playSound(SoundEffect.COMBO, 0.6);
};

/**
 * Play star sound
 * เล่นเสียงดาว
 */
export const playStarSound = (): void => {
  playSound(SoundEffect.STAR, 0.6);
};

/**
 * Background music controller
 * ตัวควบคุมเพลงประกอบ
 */
class BackgroundMusicController {
  private audio: HTMLAudioElement | null = null;
  private isPlaying: boolean = false;
  private volume: number = 0.3;

  play(musicFile: string = 'background.mp3'): void {
    if (this.audio) {
      this.stop();
    }

    this.audio = new Audio(`/music/${musicFile}`);
    this.audio.loop = true;
    this.audio.volume = this.volume;

    this.audio.play().catch((error) => {
      console.warn('Error playing background music:', error);
    });

    this.isPlaying = true;
  }

  stop(): void {
    if (this.audio) {
      this.audio.pause();
      this.audio.currentTime = 0;
      this.audio = null;
    }
    this.isPlaying = false;
  }

  pause(): void {
    if (this.audio) {
      this.audio.pause();
      this.isPlaying = false;
    }
  }

  resume(): void {
    if (this.audio) {
      this.audio.play().catch((error) => {
        console.warn('Error resuming background music:', error);
      });
      this.isPlaying = true;
    }
  }

  setVolume(volume: number): void {
    this.volume = Math.max(0, Math.min(1, volume));
    if (this.audio) {
      this.audio.volume = this.volume;
    }
  }

  getIsPlaying(): boolean {
    return this.isPlaying;
  }
}

// Export singleton instance
export const backgroundMusic = new BackgroundMusicController();

/**
 * Preload audio files
 * โหลดไฟล์เสียงล่วงหน้า
 */
export const preloadSounds = (): void => {
  const sounds = Object.values(SoundEffect);
  sounds.forEach((sound) => {
    const audio = new Audio(`/sounds/${sound}.mp3`);
    audio.preload = 'auto';
  });
};

/**
 * Check if Web Speech API is supported
 * ตรวจสอบว่าเบราว์เซอร์รองรับ Web Speech API หรือไม่
 */
export const isSpeechSynthesisSupported = (): boolean => {
  return 'speechSynthesis' in window;
};

/**
 * Get available Chinese voices
 * รับรายการเสียงภาษาจีนที่มี
 */
export const getChineseVoices = (): SpeechSynthesisVoice[] => {
  if (!isSpeechSynthesisSupported()) return [];

  const voices = window.speechSynthesis.getVoices();
  return voices.filter(
    (voice) =>
      voice.lang.includes('zh-CN') ||
      voice.lang.includes('zh-Hans') ||
      voice.lang.includes('cmn') ||
      voice.lang.includes('zh-TW')
  );
};

/**
 * Stop all audio
 * หยุดเสียงทั้งหมด
 */
export const stopAllAudio = (): void => {
  // Stop speech synthesis
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }

  // Stop background music
  backgroundMusic.stop();

  // Stop all audio elements
  const audioElements = document.querySelectorAll('audio');
  audioElements.forEach((audio) => {
    audio.pause();
    audio.currentTime = 0;
  });
};

/**
 * Audio manager for handling multiple audio sources
 * ตัวจัดการเสียงสำหรับจัดการแหล่งเสียงหลายแหล่ง
 */
export class AudioManager {
  private soundEnabled: boolean = true;
  private musicEnabled: boolean = true;

  setSoundEnabled(enabled: boolean): void {
    this.soundEnabled = enabled;
    if (!enabled) {
      window.speechSynthesis?.cancel();
    }
  }

  setMusicEnabled(enabled: boolean): void {
    this.musicEnabled = enabled;
    if (enabled) {
      backgroundMusic.resume();
    } else {
      backgroundMusic.pause();
    }
  }

  isSoundEnabled(): boolean {
    return this.soundEnabled;
  }

  isMusicEnabled(): boolean {
    return this.musicEnabled;
  }

  playEffect(effect: SoundEffect): void {
    if (this.soundEnabled) {
      playSound(effect);
    }
  }

  speakWord(word: VocabularyWord): void {
    if (this.soundEnabled) {
      speakChinese(word.chinese);
    }
  }

  playBackgroundMusic(): void {
    if (this.musicEnabled) {
      backgroundMusic.play();
    }
  }

  stopBackgroundMusic(): void {
    backgroundMusic.stop();
  }
}

// Export singleton audio manager
export const audioManager = new AudioManager();
