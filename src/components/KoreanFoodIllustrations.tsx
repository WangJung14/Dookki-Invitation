'use client';

import React from 'react';
import { motion } from 'framer-motion';

// SVG 1: Tteokbokki Pot
export function TteokbokkiPotSVG({ className = 'w-24 h-24' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Handles */}
      <path d="M15 45 C5 45, 5 60, 15 60" stroke="#C5A880" strokeWidth="3" strokeLinecap="round" />
      <path d="M85 45 C95 45, 95 60, 85 60" stroke="#C5A880" strokeWidth="3" strokeLinecap="round" />
      
      {/* Pot Body */}
      <path d="M18 40 H82 C82 40, 80 80, 50 80 C20 80, 18 40, 18 40 Z" fill="#2C2C2C" stroke="#C5A880" strokeWidth="2.5" />
      
      {/* Golden rim */}
      <ellipse cx="50" cy="40" rx="32" ry="6" fill="#E95D2A" stroke="#C5A880" strokeWidth="2.5" />
      
      {/* Delicious contents (soup, tteokbokki, boiled egg) */}
      <ellipse cx="50" cy="40" rx="28" ry="4" fill="#FF8357" />
      
      {/* Boiled Egg */}
      <circle cx="42" cy="40" r="4" fill="#FFF" />
      <circle cx="42" cy="40" r="2" fill="#F0A500" />
      
      {/* Tteok pieces (rice cakes) */}
      <rect x="52" y="38" width="10" height="3.5" rx="1.5" transform="rotate(-15 52 38)" fill="#FFF" />
      <rect x="46" y="41" width="10" height="3.5" rx="1.5" transform="rotate(10 46 41)" fill="#FFF" />
      
      {/* Green onions (accent) */}
      <rect x="62" y="39" width="4" height="2" rx="0.5" fill="#4CAF50" />
      <rect x="36" y="38" width="3" height="1.5" rx="0.5" fill="#4CAF50" />
    </svg>
  );
}

// SVG 2: Fishcake Skewer (Eomuk)
export function FishcakeSkewerSVG({ className = 'w-24 h-24' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Wooden Stick */}
      <path d="M25 85 L75 20" stroke="#D7B17C" strokeWidth="3.5" strokeLinecap="round" />
      
      {/* Zig-zag folded Fishcake */}
      <path d="M35 70 C38 64, 46 62, 45 56 C44 50, 36 48, 48 42 C60 36, 52 32, 58 26 C64 20, 68 22, 68 22" 
        stroke="#C5A880" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M35 70 C38 64, 46 62, 45 56 C44 50, 36 48, 48 42 C60 36, 52 32, 58 26 C64 20, 68 22, 68 22" 
        stroke="#FFF9E6" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        
      {/* Small details / lines */}
      <path d="M42 56 L47 57" stroke="#D7B17C" strokeWidth="1.5" />
      <path d="M49 42 L54 43" stroke="#D7B17C" strokeWidth="1.5" />
    </svg>
  );
}

// SVG 3: Ramen Bowl
export function RamenBowlSVG({ className = 'w-24 h-24' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Bowl Outer */}
      <path d="M15 45 C15 45, 17 80, 50 80 C83 80, 85 45, 85 45 Z" fill="#2C2C2C" stroke="#C5A880" strokeWidth="2.5" />
      <ellipse cx="50" cy="45" rx="35" ry="6" fill="#E95D2A" stroke="#C5A880" strokeWidth="2.5" />
      
      {/* Noodles soup */}
      <ellipse cx="50" cy="45" rx="31" ry="4" fill="#FF8357" />
      
      {/* Ramen waves */}
      <path d="M28 45 C35 43, 40 47, 50 45 C60 43, 65 47, 72 45" stroke="#FFE082" strokeWidth="2" strokeLinecap="round" />
      <path d="M32 47 C39 45, 44 49, 54 47 C64 45, 69 49, 76 47" stroke="#FFE082" strokeWidth="2" strokeLinecap="round" />
      
      {/* Nori sheet (seaweed) */}
      <rect x="25" y="32" width="12" height="15" rx="1.5" transform="rotate(-15 25 32)" fill="#1A1A1A" />
      
      {/* Green spring onions */}
      <circle cx="58" cy="45" r="1.5" fill="#4CAF50" />
      <circle cx="62" cy="43" r="1.5" fill="#4CAF50" />
      <circle cx="65" cy="46" r="1.5" fill="#4CAF50" />
    </svg>
  );
}

// SVG 4: Mandu (Korean Dumpling)
export function DumplingSVG({ className = 'w-24 h-24' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Dumpling base */}
      <path d="M20 60 C20 40, 80 40, 80 60 C80 65, 75 70, 50 70 C25 70, 20 65, 20 60 Z" fill="#FFF9E6" stroke="#C5A880" strokeWidth="2.5" />
      
      {/* Dumpling folds */}
      <path d="M50 40 C50 40, 48 55, 50 70" stroke="#C5A880" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M35 43 C35 43, 39 53, 44 65" stroke="#C5A880" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M65 43 C65 43, 61 53, 56 65" stroke="#C5A880" strokeWidth="1.5" strokeLinecap="round" />
      
      {/* Folded rim (top pinch) */}
      <path d="M20 60 C30 52, 40 50, 50 52 C60 50, 70 52, 80 60" stroke="#C5A880" strokeWidth="2" fill="none" />
    </svg>
  );
}

// Steam Effect Component
export function SteamEffect({ count = 3 }: { count?: number }) {
  return (
    <div className="absolute top-0 left-1/2 -translate-x-1/2 flex justify-center space-x-2.5 pointer-events-none">
      {Array.from({ length: count }).map((_, i) => {
        const isSlow = i % 2 === 0;
        return (
          <span
            key={i}
            className={`w-1.5 h-10 bg-dookki-orange/20 rounded-full ${
              isSlow ? 'animate-steam-slow' : 'animate-steam-medium'
            }`}
            style={{
              animationDelay: `${i * 1.2}s`,
              filter: 'blur(1px)',
            }}
          />
        );
      })}
    </div>
  );
}

// Wrapper for Floating Food Element
export function FloatingFood({
  children,
  speed = 'slow',
  className = '',
}: {
  children: React.ReactNode;
  speed?: 'slow' | 'medium';
  className?: string;
}) {
  const animClass = speed === 'slow' ? 'animate-float-slow' : 'animate-float-medium';
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1 }}
      className={`relative ${animClass} filter drop-shadow-[0_8px_16px_rgba(233,93,42,0.12)] ${className}`}
    >
      {children}
    </motion.div>
  );
}
