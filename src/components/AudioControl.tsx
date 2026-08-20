'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { playClickSound } from '@/utils/audio';

interface AudioControlProps {
  playMusic: boolean;
}

export default function AudioControl({ playMusic }: AudioControlProps) {
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize Audio
  useEffect(() => {
    const audio = new Audio('/static/audio-bg/Ta Là Của Nhau - Đông Nhi, Ông Cao Thắng  Lyrics Video - YEAH1 MUSIC.mp3');
    audio.loop = true;
    audio.volume = 0.45; // Increased volume
    audio.currentTime = 10; // Start playback from the 10th second
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  // Control playback based on parent state & handle autoplay bypass
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const startPlay = () => {
      if (playMusic && !isMuted && audio.paused) {
        audio.play().catch((err) => {
          console.log('Autoplay fallback blocked:', err);
        });
      }
    };

    if (playMusic && !isMuted) {
      audio.play().then(() => {
        // Success
      }).catch((err) => {
        console.log('Initial autoplay blocked, adding interaction listeners:', err);
        // Add click, touch, and key listeners to play on first user interaction
        window.addEventListener('click', startPlay, { once: true });
        window.addEventListener('touchstart', startPlay, { once: true });
        window.addEventListener('keydown', startPlay, { once: true });
      });
    } else {
      audio.pause();
    }

    return () => {
      window.removeEventListener('click', startPlay);
      window.removeEventListener('touchstart', startPlay);
      window.removeEventListener('keydown', startPlay);
    };
  }, [playMusic, isMuted]);

  const toggleMute = () => {
    playClickSound();
    const newMuted = !isMuted;
    setIsMuted(newMuted);

    const audio = audioRef.current;
    if (!audio) return;

    if (newMuted) {
      audio.pause();
    } else if (playMusic) {
      audio.play().catch((err) => {
        console.log('Failed to resume audio on unmute:', err);
      });
    }
  };

  if (!playMusic) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={toggleMute}
        className={`p-3.5 rounded-full border border-dookki-gold/30 shadow-lg flex items-center justify-center transition-all duration-300 transform hover:scale-105 active:scale-95 ${
          isMuted 
            ? 'bg-dookki-charcoal/80 text-dookki-gray hover:bg-dookki-charcoal' 
            : 'bg-white text-dookki-orange hover:bg-dookki-cream-dark'
        }`}
        title={isMuted ? 'Bật nhạc' : 'Tắt nhạc'}
      >
        {isMuted ? (
          <VolumeX className="w-5 h-5" />
        ) : (
          <Volume2 className="w-5 h-5 animate-pulse" />
        )}
      </button>
    </div>
  );
}
