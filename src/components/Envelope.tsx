'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { playPaperSound, playClickSound } from '@/utils/audio';
import { FloatingFood, TteokbokkiPotSVG, FishcakeSkewerSVG, DumplingSVG } from './KoreanFoodIllustrations';

interface EnvelopeProps {
  guestName: string;
  onOpen: () => void;
}

export default function Envelope({ guestName, onOpen }: EnvelopeProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [burstHearts, setBurstHearts] = useState<{ id: number; x: number; y: number; scale: number; rotate: number }[]>([]);
  
  const flapRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const envelopeRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Disable scroll during intro
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).lenis) {
      (window as any).lenis.stop();
    }
    return () => {
      if (typeof window !== 'undefined' && (window as any).lenis) {
        (window as any).lenis.start();
      }
    };
  }, []);

  const handleOpen = () => {
    if (isAnimating || isOpen) return;
    setIsAnimating(true);
    playPaperSound();

    // Trigger Heart Burst Effect radiating from envelope center
    const heartsCount = 28;
    const heartsList = Array.from({ length: heartsCount }).map((_, i) => {
      const angle = (i / heartsCount) * 360 + (Math.random() * 20 - 10);
      const velocity = Math.random() * 200 + 120; // radial explosion distance
      const radian = (angle * Math.PI) / 180;
      return {
        id: i,
        x: Math.cos(radian) * velocity,
        y: Math.sin(radian) * velocity,
        scale: Math.random() * 0.7 + 0.6,
        rotate: Math.random() * 120 - 60,
      };
    });
    setBurstHearts(heartsList);

    // 1. Animate Flap opening (rotating up 180 deg)
    gsap.to(flapRef.current, {
      rotateX: -180,
      duration: 1.2,
      ease: 'power2.inOut',
      onComplete: () => {
        // Z-index adjustment so flap is behind card when card slides out
        if (flapRef.current) {
          flapRef.current.style.zIndex = '5';
        }
        
        // 2. Slide card up out of envelope
        gsap.to(cardRef.current, {
          y: -180,
          scale: 1.05,
          rotate: -2,
          duration: 1.5,
          ease: 'back.out(1.2)',
          onComplete: () => {
            // 3. Zoom into card & Fade out entire envelope container
            gsap.to(containerRef.current, {
              opacity: 0,
              scale: 1.1,
              duration: 1,
              delay: 0.5,
              ease: 'power2.out',
              onComplete: () => {
                setIsOpen(true);
                setIsAnimating(false);
                onOpen(); // Trigger parent to unlock scroll & show site
              }
            });
          }
        });
      }
    });
  };

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-dookki-charcoal text-dookki-cream overflow-hidden px-4"
    >
      {/* Background Ambience: Video Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-65"
        >
          <source src="https://cdn.pixabay.com/video/2022/11/27/140669-775595968_large.mp4" type="video/mp4" />
        </video>
        {/* Subtle dark overlay for readability */}
        <div className="absolute inset-0 bg-dookki-charcoal/45 pointer-events-none" />
      </div>

      {/* Floating Hearts for Cute Wedding Effect */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        {[...Array(12)].map((_, i) => {
          const size = Math.random() * 15 + 10; // 10px to 25px
          const delay = Math.random() * 5;
          const duration = Math.random() * 4 + 4; // 4s to 8s
          const left = Math.random() * 100; // 0% to 100%
          
          return (
            <motion.svg
              key={i}
              viewBox="0 0 24 24"
              fill="currentColor"
              className="absolute text-rose-500/20"
              style={{
                width: size,
                height: size,
                left: `${left}%`,
                bottom: '-5%',
              }}
              initial={{ y: 0, opacity: 0, scale: 0.5, rotate: 0 }}
              animate={{
                y: '-115vh',
                opacity: [0, 0.7, 0.7, 0],
                scale: [0.5, 1.2, 1, 0.8],
                rotate: [0, 20, -20, 0],
              }}
              transition={{
                duration: duration,
                delay: delay,
                repeat: Infinity,
                ease: 'linear',
              }}
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </motion.svg>
          );
        })}
      </div>

      {/* Polaroid Corner Photos (Wedding Style) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
        {/* Top-Left */}
        <motion.div
          initial={{ opacity: 0, x: -50, rotate: -15 }}
          animate={{ opacity: 0.9, x: 0, rotate: -6 }}
          whileHover={{ scale: 1.1, rotate: 0, zIndex: 30 }}
          className="absolute top-2 left-2 md:top-8 md:left-8 p-1.5 pb-4 bg-white border border-dookki-gold/30 shadow-lg rounded-sm w-24 h-30 sm:w-32 sm:h-40 md:w-44 md:h-56 transform cursor-pointer origin-center pointer-events-auto"
        >
          <div className="w-full h-[78%] overflow-hidden bg-gray-100 rounded-xs">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/static/background_welcome/bg-1.jpg" alt="Memory 1" className="w-full h-full object-cover select-none pointer-events-none" />
          </div>
          <div className="text-center font-serif text-[6px] sm:text-[9px] md:text-xs text-dookki-charcoal mt-1 font-bold">
            Love Story
          </div>
        </motion.div>

        {/* Top-Right */}
        <motion.div
          initial={{ opacity: 0, x: 50, rotate: 15 }}
          animate={{ opacity: 0.9, x: 0, rotate: 8 }}
          whileHover={{ scale: 1.1, rotate: 0, zIndex: 30 }}
          className="absolute top-2 right-2 md:top-8 md:right-8 p-1.5 pb-4 bg-white border border-dookki-gold/30 shadow-lg rounded-sm w-24 h-30 sm:w-32 sm:h-40 md:w-44 md:h-56 transform cursor-pointer origin-center pointer-events-auto"
        >
          <div className="w-full h-[78%] overflow-hidden bg-gray-100 rounded-xs">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/static/background_welcome/bg-2.jpg" alt="Memory 2" className="w-full h-full object-cover select-none pointer-events-none" />
          </div>
          <div className="text-center font-serif text-[6px] sm:text-[9px] md:text-xs text-dookki-charcoal mt-1 font-bold">
            Sweet Moments
          </div>
        </motion.div>

        {/* Bottom-Left */}
        <motion.div
          initial={{ opacity: 0, x: -50, rotate: 15 }}
          animate={{ opacity: 0.9, x: 0, rotate: 5 }}
          whileHover={{ scale: 1.1, rotate: 0, zIndex: 30 }}
          className="absolute bottom-2 left-2 md:bottom-8 md:left-8 p-1.5 pb-4 bg-white border border-dookki-gold/30 shadow-lg rounded-sm w-24 h-30 sm:w-32 sm:h-40 md:w-44 md:h-56 transform cursor-pointer origin-center pointer-events-auto"
        >
          <div className="w-full h-[78%] overflow-hidden bg-gray-100 rounded-xs">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/static/background_welcome/bg-3.jpg" alt="Memory 3" className="w-full h-full object-cover select-none pointer-events-none" />
          </div>
          <div className="text-center font-serif text-[6px] sm:text-[9px] md:text-xs text-dookki-charcoal mt-1 font-bold">
            Together
          </div>
        </motion.div>

        {/* Bottom-Right */}
        <motion.div
          initial={{ opacity: 0, x: 50, rotate: -15 }}
          animate={{ opacity: 0.9, x: 0, rotate: -8 }}
          whileHover={{ scale: 1.1, rotate: 0, zIndex: 30 }}
          className="absolute bottom-2 right-2 md:bottom-8 md:right-8 p-1.5 pb-4 bg-white border border-dookki-gold/30 shadow-lg rounded-sm w-24 h-30 sm:w-32 sm:h-40 md:w-44 md:h-56 transform cursor-pointer origin-center pointer-events-auto"
        >
          <div className="w-full h-[78%] overflow-hidden bg-gray-100 rounded-xs">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/static/background_welcome/bg-4.jpg" alt="Memory 4" className="w-full h-full object-cover select-none pointer-events-none" />
          </div>
          <div className="text-center font-serif text-[6px] sm:text-[9px] md:text-xs text-dookki-charcoal mt-1 font-bold">
            Forever
          </div>
        </motion.div>
      </div>

      <div className="text-center z-10 mb-8 max-w-sm">
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="font-sans text-xs uppercase tracking-widest text-dookki-orange font-semibold"
        >
          Special Invitation
        </motion.p>
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="font-serif text-3xl font-bold mt-2 text-dookki-orange"
        >
          Bạn Nhận Được 1 Lời Mời
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 1 }}
          className="font-sans text-dookki-gray text-xs mt-2"
        >
          Click để mở phong thư đặc biệt bên dưới
        </motion.p>
      </div>

      {/* 3D Envelope Container */}
      <div 
        ref={envelopeRef}
        onClick={handleOpen}
        className="relative w-80 h-52 md:w-96 md:h-60 cursor-pointer group preserve-3d z-20"
        style={{ perspective: '1000px' }}
      >
        {/* Heart Burst Particles */}
        {burstHearts.map((heart) => (
          <motion.svg
            key={heart.id}
            viewBox="0 0 24 24"
            fill="currentColor"
            className="absolute text-rose-500 w-6 h-6 pointer-events-none z-30 filter drop-shadow-[0_4px_8px_rgba(244,63,94,0.4)]"
            style={{
              left: '50%',
              top: '50%',
              marginLeft: '-12px',
              marginTop: '-12px',
            }}
            initial={{ x: 0, y: 0, scale: 0.1, opacity: 1, rotate: 0 }}
            animate={{
              x: heart.x,
              y: heart.y,
              scale: [0.1, heart.scale, 0],
              opacity: [1, 1, 0],
              rotate: heart.rotate,
            }}
            transition={{
              duration: 1.5,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </motion.svg>
        ))}

        {/* Shadow behind envelope */}
        <div className="absolute inset-x-4 bottom-0 h-4 bg-black/60 blur-xl rounded-full transition-all duration-500 group-hover:scale-105 group-hover:blur-2xl" />

        {/* Envelope Body */}
        <div className="absolute inset-0 bg-[#D68294] border border-dookki-gold/20 rounded-b-xl shadow-2xl z-10 overflow-hidden">
          {/* Internal shadow texture */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
        </div>

        {/* The Invitation Card (slides out of envelope) */}
        <div 
          ref={cardRef}
          className="absolute inset-x-4 top-4 bottom-4 bg-[#FCF9F2] rounded-lg shadow-lg z-0 flex flex-col items-center justify-center p-6 text-dookki-charcoal border border-dookki-gold/40 text-center"
        >
          <div className="border border-dookki-orange/20 w-full h-full rounded-md p-4 flex flex-col justify-between relative overflow-hidden">
            {/* Paper texture overlay */}
            <div className="absolute inset-0 paper-texture opacity-30 pointer-events-none" />
            
            <span className="font-serif text-xs italic text-dookki-orange tracking-wider">Thân gửi</span>
            <h3 className="font-serif text-xl font-bold text-dookki-charcoal my-2 px-1 border-b border-dookki-gold/30 pb-2">
              {guestName || 'Quý Khách'}
            </h3>
            <span className="font-sans text-[10px] uppercase tracking-widest text-dookki-gray font-semibold">
              Bấm để bắt đầu trải nghiệm
            </span>
          </div>
        </div>

        {/* Left and Right Triangles of Envelope (Front) */}
        <div className="absolute inset-0 z-20 pointer-events-none">
          {/* Left triangle */}
          <div 
            className="absolute left-0 bottom-0 top-0 w-1/2 bg-[#EAA2B2] border-l border-b border-dookki-gold/10" 
            style={{ clipPath: 'polygon(0 0, 100% 50%, 0 100%)' }}
          />
          {/* Right triangle */}
          <div 
            className="absolute right-0 bottom-0 top-0 w-1/2 bg-[#EAA2B2] border-r border-b border-dookki-gold/10" 
            style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 50%)' }}
          />
          {/* Bottom triangle */}
          <div 
            className="absolute inset-x-0 bottom-0 h-2/3 bg-[#DF91A1] border-b border-dookki-gold/15 rounded-b-xl" 
            style={{ clipPath: 'polygon(0 100%, 50% 30%, 100% 100%)' }}
          />
        </div>

        {/* Flap (3D top triangle fold) */}
        <div 
          ref={flapRef}
          className="absolute inset-x-0 top-0 h-1/2 bg-[#F5B1C0] border-t border-dookki-gold/20 origin-top z-30 pointer-events-none"
          style={{ 
            clipPath: 'polygon(0 0, 50% 100%, 100% 0)',
            transformStyle: 'preserve-3d',
            backfaceVisibility: 'hidden',
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="mt-8 font-sans text-[10px] uppercase tracking-wider text-dookki-orange/80 font-bold border border-dookki-orange/30 px-3 py-1 rounded-full bg-dookki-orange/5 animate-pulse-glow"
      >
        Click Envelope to Open
      </motion.div>
    </div>
  );
}
