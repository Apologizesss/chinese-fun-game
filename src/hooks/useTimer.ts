// useTimer Hook
// Custom hook for managing game timer
// Hook สำหรับจัดการตัวจับเวลาในเกม

import { useState, useEffect, useRef, useCallback } from 'react';

export interface UseTimerOptions {
  initialTime: number;
  onTimeUp?: () => void;
  onTick?: (timeRemaining: number) => void;
  warningThreshold?: number;
}

export interface UseTimerReturn {
  timeRemaining: number;
  isRunning: boolean;
  isPaused: boolean;
  isWarning: boolean;
  startTimer: () => void;
  pauseTimer: () => void;
  resumeTimer: () => void;
  resetTimer: (newTime?: number) => void;
  stopTimer: () => void;
  addTime: (seconds: number) => void;
}

export const useTimer = ({
  initialTime,
  onTimeUp,
  onTick,
  warningThreshold = 10,
}: UseTimerOptions): UseTimerReturn => {
  const [timeRemaining, setTimeRemaining] = useState<number>(initialTime);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);
  const pausedTimeRef = useRef<number>(initialTime);

  // Check if timer is in warning state
  const isWarning = timeRemaining <= warningThreshold && timeRemaining > 0;

  // Clear interval helper
  const clearTimerInterval = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  // Start timer
  const startTimer = useCallback(() => {
    if (isRunning && !isPaused) return;

    setIsRunning(true);
    setIsPaused(false);
    startTimeRef.current = Date.now();
    pausedTimeRef.current = timeRemaining;

    intervalRef.current = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);
      const newTime = Math.max(0, pausedTimeRef.current - elapsed);

      setTimeRemaining(newTime);

      if (onTick) {
        onTick(newTime);
      }

      if (newTime <= 0) {
        clearTimerInterval();
        setIsRunning(false);
        if (onTimeUp) {
          onTimeUp();
        }
      }
    }, 100); // Update every 100ms for smooth countdown
  }, [isRunning, isPaused, timeRemaining, onTick, onTimeUp, clearTimerInterval]);

  // Pause timer
  const pauseTimer = useCallback(() => {
    if (!isRunning || isPaused) return;

    setIsPaused(true);
    pausedTimeRef.current = timeRemaining;
    clearTimerInterval();
  }, [isRunning, isPaused, timeRemaining, clearTimerInterval]);

  // Resume timer
  const resumeTimer = useCallback(() => {
    if (!isPaused) return;

    setIsPaused(false);
    startTimeRef.current = Date.now();
    pausedTimeRef.current = timeRemaining;

    intervalRef.current = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);
      const newTime = Math.max(0, pausedTimeRef.current - elapsed);

      setTimeRemaining(newTime);

      if (onTick) {
        onTick(newTime);
      }

      if (newTime <= 0) {
        clearTimerInterval();
        setIsRunning(false);
        if (onTimeUp) {
          onTimeUp();
        }
      }
    }, 100);
  }, [isPaused, timeRemaining, onTick, onTimeUp, clearTimerInterval]);

  // Reset timer
  const resetTimer = useCallback((newTime?: number) => {
    clearTimerInterval();
    const resetTime = newTime !== undefined ? newTime : initialTime;
    setTimeRemaining(resetTime);
    setIsRunning(false);
    setIsPaused(false);
    pausedTimeRef.current = resetTime;
  }, [initialTime, clearTimerInterval]);

  // Stop timer
  const stopTimer = useCallback(() => {
    clearTimerInterval();
    setIsRunning(false);
    setIsPaused(false);
  }, [clearTimerInterval]);

  // Add time (bonus)
  const addTime = useCallback((seconds: number) => {
    setTimeRemaining((prev) => {
      const newTime = prev + seconds;
      pausedTimeRef.current = newTime;
      return newTime;
    });
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      clearTimerInterval();
    };
  }, [clearTimerInterval]);

  return {
    timeRemaining,
    isRunning,
    isPaused,
    isWarning,
    startTimer,
    pauseTimer,
    resumeTimer,
    resetTimer,
    stopTimer,
    addTime,
  };
};
