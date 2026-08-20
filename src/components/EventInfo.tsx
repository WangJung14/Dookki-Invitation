'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Shirt, Gift, ExternalLink } from 'lucide-react';
import { playClickSound } from '@/utils/audio';

export default function EventInfo() {
  const cards = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Địa Điểm',
      detail1: 'Dookki Nguyễn Gia Trí',
      detail2: '139 Nguyễn Gia Trí, Thạnh Mỹ Tây, Hồ Chí Minh 66000, Vietnam',
      actionText: 'Xem Bản Đồ',
      actionUrl: 'https://maps.app.goo.gl/XuBLVxFjSY6mTG257',
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Thời Gian',
      detail1: '18:00 - 21:00',
      detail2: 'Thứ Năm, 27 Tháng 08, 2026',
      actionText: 'Thêm Lịch',
      actionUrl: 'https://calendar.google.com',
    },
    {
      icon: <Shirt className="w-6 h-6" />,
      title: 'Dress Code',
      detail1: 'Signature Orange & White/Cream',
      detail2: 'Cam thương hiệu Dookki hoặc Trắng/Kem nhã nhặn',
    },
    {
      icon: <Gift className="w-6 h-6" />,
      title: 'Quà Tặng',
      detail1: 'Chỉ mang theo một chiếc bụng đói!',
      detail2: 'Đại tiệc buffet lẩu tteokbokki đã chuẩn bị sẵn sàng',
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 30, opacity: 0, scale: 0.95 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        type: 'spring' as const,
        stiffness: 70,
        damping: 15,
      },
    },
  };

  return (
    <section className="relative min-h-screen py-24 bg-[#FAF7F0] flex flex-col items-center justify-center px-4 overflow-hidden">
      {/* Decorative details */}
      <div className="absolute inset-0 paper-texture opacity-30 pointer-events-none" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-dookki-gold/30 to-transparent" />

      <div className="text-center max-w-xl mb-16 z-10">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="font-sans text-[10px] uppercase tracking-[0.25em] text-dookki-orange font-bold mb-3"
        >
          Event Details
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ delay: 0.1 }}
          className="font-serif text-3xl md:text-4xl font-bold text-dookki-charcoal"
        >
          Thông Tin Buổi Tiệc
        </motion.h2>
        <div className="w-16 h-1 bg-dookki-orange mx-auto mt-4 rounded-full" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl z-10"
      >
        {cards.map((card, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(233,93,42,0.06)' }}
            onClick={() => {
              if (card.actionUrl) {
                playClickSound();
                window.open(card.actionUrl, '_blank');
              }
            }}
            className={`group bg-white border border-dookki-gold/20 rounded-2xl p-6 md:p-8 flex flex-col justify-between transition-all duration-300 relative overflow-hidden ${
              card.actionUrl ? 'cursor-pointer hover:border-dookki-orange/30' : ''
            }`}
          >
            {/* Glowing Orange accent on hover */}
            <div className="absolute top-0 left-0 w-1.5 h-full bg-dookki-orange transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
            
            <div>
              {/* Icon widget */}
              <div className="w-12 h-12 rounded-xl bg-dookki-orange/5 text-dookki-orange flex items-center justify-center mb-6 group-hover:bg-dookki-orange group-hover:text-white transition-colors duration-300">
                {card.icon}
              </div>

              <h3 className="font-serif text-xl font-bold text-dookki-charcoal mb-3">
                {card.title}
              </h3>
              
              <p className="font-sans font-medium text-dookki-charcoal/90 text-sm md:text-base mb-1">
                {card.detail1}
              </p>
              
              <p className="font-sans text-dookki-gray text-xs md:text-sm leading-relaxed">
                {card.detail2}
              </p>
            </div>

            {card.actionText && (
              <div className="flex items-center space-x-1.5 mt-6 font-sans text-xs font-semibold text-dookki-orange group-hover:text-dookki-orange-dark transition-colors duration-300">
                <span>{card.actionText}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </div>
            )}
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
