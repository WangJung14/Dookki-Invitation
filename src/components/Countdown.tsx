'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Target date: August 30, 2026 at 18:00 (6:00 PM)
const TARGET_DATE = new Date('2026-08-27T18:00:00').getTime();

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    const calculateTimeLeft = () => {
      const difference = TARGET_DATE - new Date().getTime();
      let newTimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

      if (difference > 0) {
        newTimeLeft = {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      }
      return newTimeLeft;
    };

    setTimeLeft(calculateTimeLeft());
    
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!mounted) return null;

  const timeUnits = [
    { label: 'Ngày', value: timeLeft.days },
    { label: 'Giờ', value: timeLeft.hours },
    { label: 'Phút', value: timeLeft.minutes },
    { label: 'Giây', value: timeLeft.seconds },
  ];

  return (
    <section className="relative min-h-screen py-24 bg-[#FAF7F0] text-dookki-charcoal flex flex-col items-center justify-center px-4 overflow-hidden">
      {/* Background Glows & Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-dookki-orange/10 blur-[130px]" />
        
        {/* Floating circles */}
        <div className="absolute top-10 left-10 w-4 h-4 rounded-full bg-dookki-orange/20 blur-sm animate-float-slow" />
        <div className="absolute bottom-20 right-20 w-6 h-6 rounded-full bg-dookki-orange/30 blur-sm animate-float-medium" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-1/3 left-1/4 w-3 h-3 rounded-full bg-dookki-orange/15 blur-[1px] animate-float-slow" style={{ animationDelay: '4s' }} />
      </div>

      <div className="text-center max-w-xl mb-16 z-10">
        <p className="font-sans text-[10px] uppercase tracking-[0.25em] text-dookki-orange font-bold mb-3">
          Ticking Away
        </p>
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-black">
          Đếm Ngược Buổi Tiệc
        </h2>
        <div className="w-16 h-1 bg-dookki-orange mx-auto mt-4 rounded-full" />
      </div>

      {/* Countdown Grid */}
      <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8 w-full max-w-3xl z-10">
        {timeUnits.map((unit, index) => (
          <div key={index} className="flex flex-col items-center">
            {/* Countdown card wrapper */}
            <div className="relative w-20 h-24 sm:w-28 sm:h-32 rounded-2xl border border-dookki-gold/30 bg-[#2A2A2A] flex items-center justify-center shadow-lg animate-pulse-glow overflow-hidden">
              {/* Card Divider Line (mimics mechanical flip clock) */}
              <div className="absolute inset-x-0 top-1/2 h-px bg-dookki-charcoal/30 z-10" />

              {/* Animate number change */}
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={unit.value}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 120, damping: 14 }}
                  className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-dookki-orange select-none"
                >
                  {unit.value.toString().padStart(2, '0')}
                </motion.span>
              </AnimatePresence>
            </div>
            
            {/* Label */}
            <span className="font-sans text-xs uppercase tracking-widest text-dookki-gray mt-4 font-bold">
              {unit.label}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-16 z-10 text-center max-w-xs">
        <p className="font-sans text-xs text-dookki-gray leading-relaxed">
          Sự kiện sẽ bắt đầu đúng giờ. Hãy hoàn thành RSVP xác nhận của bạn ở phần kế tiếp nhé!
        </p>
      </div>
    </section>
  );
}
