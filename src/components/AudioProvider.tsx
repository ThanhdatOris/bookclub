"use client";

import { createContext, ReactNode, useCallback, useContext, useRef, useState } from "react";

interface AudioContextType {
  playBgMusic: () => void;
  stopBgMusic: () => void;
  playVfx: (name: VfxSound) => void;
  isMusicPlaying: boolean;
  toggleMusic: () => void;
}

// Sound effect names - user will add these files to /public/audio/
export type VfxSound = 
  | "envelope-open" 
  | "scroll-reveal" 
  | "button-click" 
  | "success" 
  | "confetti";

const AudioContext = createContext<AudioContextType | null>(null);

export function useAudio() {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error("useAudio must be used within AudioProvider");
  }
  return context;
}

interface AudioProviderProps {
  children: ReactNode;
}

export function AudioProvider({ children }: AudioProviderProps) {
  const bgMusicRef = useRef<HTMLAudioElement | null>(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const playBgMusic = useCallback(() => {
    if (!bgMusicRef.current) {
      bgMusicRef.current = new Audio("/audio/mix_1m52s (audio-joiner.com).mp3");
      bgMusicRef.current.loop = true;
      bgMusicRef.current.volume = 0.3;
    }
    bgMusicRef.current.play().catch(() => {
      // Auto-play blocked, user needs to interact first
    });
    setIsMusicPlaying(true);
  }, []);

  const stopBgMusic = useCallback(() => {
    if (bgMusicRef.current) {
      bgMusicRef.current.pause();
      bgMusicRef.current.currentTime = 0;
    }
    setIsMusicPlaying(false);
  }, []);

  const toggleMusic = useCallback(() => {
    if (isMusicPlaying) {
      stopBgMusic();
    } else {
      playBgMusic();
    }
  }, [isMusicPlaying, playBgMusic, stopBgMusic]);

  const playVfx = useCallback((name: VfxSound) => {
    const audio = new Audio(`/audio/${name}.mp3`);
    audio.volume = 0.5;
    audio.play().catch(() => {
      // Sound blocked
    });
  }, []);

  return (
    <AudioContext value={{
      playBgMusic,
      stopBgMusic,
      playVfx,
      isMusicPlaying,
      toggleMusic,
    }}>
      {children}
    </AudioContext>
  );
}
