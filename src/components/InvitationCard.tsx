'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { TteokbokkiPotSVG } from './KoreanFoodIllustrations';

interface InvitationCardProps {
  guestName: string;
}

export default function InvitationCard({ guestName }: InvitationCardProps) {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center py-20 px-4 overflow-hidden bg-dookki-cream">
      {/* Decorative background grid and shapes */}
      <div className="absolute inset-0 paper-texture opacity-40 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-dookki-orange/5 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Subtle steam animations rising in background */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex justify-center space-x-3 pointer-events-none opacity-60">
        <span className="w-1.5 h-16 bg-dookki-orange/10 rounded-full animate-steam-slow" />
        <span className="w-1.5 h-24 bg-dookki-orange/15 rounded-full animate-steam-medium" style={{ animationDelay: '1.5s' }} />
        <span className="w-1.5 h-12 bg-dookki-orange/10 rounded-full animate-steam-slow" style={{ animationDelay: '0.7s' }} />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95, rotate: 1 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-2xl bg-white border border-dookki-gold/40 rounded-2xl p-8 md:p-12 shadow-xl relative overflow-hidden text-center text-dookki-charcoal"
      >
        {/* Decorative corner borders */}
        <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-dookki-gold" />
        <div className="absolute top-4 right-4 w-8 h-8 border-t border-r border-dookki-gold" />
        <div className="absolute bottom-4 left-4 w-8 h-8 border-b border-l border-dookki-gold" />
        <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-dookki-gold" />

        {/* Small header details */}
        <div className="flex flex-col items-center justify-center mb-6">
          <motion.div 
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="w-12 h-12 text-dookki-orange mb-2"
          >
            <TteokbokkiPotSVG className="w-full h-full" />
          </motion.div>
          <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-dookki-orange font-bold">
            Dookki Korean Buffet Party
          </span>
        </div>

        {/* Guest Name Greeting */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mb-6"
        >
          <span className="font-serif italic text-dookki-gray text-lg block mb-1">
            Trân trọng kính mời
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-dookki-orange border-b border-dookki-gold/30 pb-3 inline-block px-8 max-w-full truncate">
            {guestName || 'Quý Khách'}
          </h2>
        </motion.div>

        {/* Main invitation body text */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="space-y-4 max-w-lg mx-auto font-sans text-sm md:text-base leading-relaxed text-dookki-charcoal/80"
        >
          <p>
            Đến tham dự buổi tiệc ẩm thực Hàn Quốc thân mật, ấm cúng và đầy niềm vui cùng chúng tôi. Hãy sẵn sàng đắm chìm trong thế giới Lẩu Tteokbokki tự chọn chuẩn vị và các món ăn kèm hấp dẫn mang tinh thần ẩm thực Hàn Quốc hiện đại.
          </p>
          <p className="font-serif italic text-dookki-orange font-medium">
            &ldquo;Sự hiện diện của bạn là niềm vinh hạnh lớn của chúng tôi.&rdquo;
          </p>
        </motion.div>

        {/* Details Summary */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="grid grid-cols-2 gap-4 border-t border-b border-dookki-gold/20 py-6 my-8 max-w-md mx-auto"
        >
          <div>
            <span className="font-sans text-[9px] uppercase tracking-widest text-dookki-gray block mb-1 font-semibold">Ngày diễn ra</span>
            <span className="font-serif text-base font-bold text-dookki-charcoal">27 Tháng 08, 2026</span>
          </div>
          <div>
            <span className="font-sans text-[9px] uppercase tracking-widest text-dookki-gray block mb-1 font-semibold">Thời gian</span>
            <span className="font-serif text-base font-bold text-dookki-charcoal">18:00 - 21:00</span>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="font-sans text-[11px] text-dookki-gray font-semibold tracking-wider px-4"
        >
          Dookki • 139 Nguyễn Gia Trí, Thạnh Mỹ Tây, Hồ Chí Minh
        </motion.p>
      </motion.div>

      {/* Animated Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 1, repeat: Infinity, repeatType: 'reverse' }}
        className="absolute bottom-8 flex flex-col items-center cursor-pointer z-10"
        onClick={() => {
          if (typeof window !== 'undefined' && (window as any).lenis) {
            (window as any).lenis.scrollTo(window.innerHeight);
          }
        }}
      >
        <span className="font-sans text-[9px] uppercase tracking-[0.2em] text-dookki-orange/70 font-bold mb-1.5">Cuộn để xem chi tiết</span>
        <ChevronDown className="w-4 h-4 text-dookki-orange" />
      </motion.div>
    </section>
  );
}
