// useAudio Hook
// Custom hook for managing audio in the game
// Hook สำหรับจัดการเสียงในเกม

import { useState, useEffect, useCallback, useRef } from 'react';
import { VocabularyWord } from '../types/game.types';
import {
  speakChinese,
  playSound,
  SoundEffect,
  backgroundMusic,
  isSpeechSynthesisSupported,
  loadVoices,
} from '../utils/audioHelper';

export interface UseAudioOptions {
  soundEnabled?: boolean;
  musicEnabled?: boolean;
  autoPlay?: boolean;
}

export interface UseAudioReturn {
  soundEnabled: boolean;
  musicEnabled: boolean;
  isPlaying: boolean;
  isSpeechSupported: boolean;
  toggleSound: () => void;
  toggleMusic: () => void;
  playWord: (word: VocabularyWord) => void;
  playCorrect: () => void;
  playWrong: () => void;
  playClick: () => void;
  playLevelComplete: () => void;
  playCombo: () => void;
  playStar: () => void;
  playEffect: (effect: SoundEffect) => void;
  startBackgroundMusic: () => void;
  stopBackgroundMusic: () => void;
  stopAllSounds: () => void;
}

export const useAudio = (options: UseAudioOptions = {}): UseAudioReturn => {
  const {
    soundEnabled: initialSoundEnabled = true,
    musicEnabled: initialMusicEnabled = true,
    autoPlay = false,
  } = options;

  const [soundEnabled, setSoundEnabled] = useState<boolean>(initialSoundEnabled);
  const [musicEnabled, setMusicEnabled] = useState<boolean>(initialMusicEnabled);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isSpeechSupported, setIsSpeechSupported] = useState<boolean>(false);
  const currentAudioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize speech synthesis and load voices
  useEffect(() => {
    const checkSpeechSupport = async () => {
      const supported = isSpeechSynthesisSupported();
      setIsSpeechSupported(supported);

      if (supported) {
        await loadVoices();
      }
    };

    checkSpeechSupport();
  }, []);

  // Auto-play background music if enabled
  useEffect(() => {
    if (autoPlay && musicEnabled) {
      startBackgroundMusic();
    }

    return () => {
      if (autoPlay) {
        backgroundMusic.stop();
      }
    };
  }, [autoPlay, musicEnabled]);

  // Toggle sound on/off
  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const newValue = !prev;
      if (!newValue) {
        // Stop all speech when disabled
        window.speechSynthesis?.cancel();
      }
      return newValue;
    });
  }, []);

  // Toggle music on/off
  const toggleMusic = useCallback(() => {
    setMusicEnabled((prev) => {
      const newValue = !prev;
      if (newValue) {
        backgroundMusic.resume();
      } else {
        backgroundMusic.pause();
      }
      return newValue;
    });
  }, []);

  // Play Chinese word pronunciation
  const playWord = useCallback(
    (word: VocabularyWord) => {
      if (!soundEnabled) return;

      setIsPlaying(true);

      try {
        speakChinese(word.chinese);

        // Set playing state to false after a delay
        setTimeout(() => {
          setIsPlaying(false);
        }, 2000);
      } catch (error) {
        console.error('Error playing word:', error);
        setIsPlaying(false);
      }
    },
    [soundEnabled]
  );

  // Play correct answer sound
  const playCorrect = useCallback(() => {
    if (!soundEnabled) return;
    playSound(SoundEffect.CORRECT, 0.7);
  }, [soundEnabled]);

  // Play wrong answer sound
  const playWrong = useCallback(() => {
    if (!soundEnabled) return;
    playSound(SoundEffect.WRONG, 0.7);
  }, [soundEnabled]);

  // Play button click sound
  const playClick = useCallback(() => {
    if (!soundEnabled) return;
    playSound(SoundEffect.BUTTON_CLICK, 0.5);
  }, [soundEnabled]);

  // Play level complete sound
  const playLevelComplete = useCallback(() => {
    if (!soundEnabled) return;
    playSound(SoundEffect.LEVEL_COMPLETE, 0.8);
  }, [soundEnabled]);

  // Play combo sound
  const playCombo = useCallback(() => {
    if (!soundEnabled) return;
    playSound(SoundEffect.COMBO, 0.6);
  }, [soundEnabled]);

  // Play star sound
  const playStar = useCallback(() => {
    if (!soundEnabled) return;
    playSound(SoundEffect.STAR, 0.6);
  }, [soundEnabled]);

  // Play generic sound effect
  const playEffect = useCallback(
    (effect: SoundEffect) => {
      if (!soundEnabled) return;
      playSound(effect);
    },
    [soundEnabled]
  );

  // Start background music
  const startBackgroundMusic = useCallback(() => {
    if (!musicEnabled) return;
    backgroundMusic.play();
  }, [musicEnabled]);

  // Stop background music
  const stopBackgroundMusic = useCallback(() => {
    backgroundMusic.stop();
  }, []);

  // Stop all sounds
  const stopAllSounds = useCallback(() => {
    // Stop speech synthesis
    window.speechSynthesis?.cancel();

    // Stop background music
    backgroundMusic.stop();

    // Stop current audio element
    if (currentAudioRef.current) {
      currentAudioRef.current.pause();
      currentAudioRef.current.currentTime = 0;
    }

    setIsPlaying(false);
  }, []);

  return {
    soundEnabled,
    musicEnabled,
    isPlaying,
    isSpeechSupported,
    toggleSound,
    toggleMusic,
    playWord,
    playCorrect,
    playWrong,
    playClick,
    playLevelComplete,
    playCombo,
    playStar,
    playEffect,
    startBackgroundMusic,
    stopBackgroundMusic,
    stopAllSounds,
  };
};
