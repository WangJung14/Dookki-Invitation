'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { playClickSound } from '@/utils/audio';

const images = [
  {
    url: '/static/food/hot-pot.webp',
    title: 'Lẩu Tteokbokki Đặc Trưng',
    aspect: 'aspect-[4/3]',
  },
  {
    url: '/static/food/sauce.webp',
    title: 'Quầy Sốt Tự Chọn Độc Quyền',
    aspect: 'aspect-[3/4]',
  },
  {
    url: '/static/food/fry-food.png',
    title: 'Đồ Chiên Giòn Rụm',
    aspect: 'aspect-[1/1]',
  },
  {
    url: '/static/food/chicken.jfif',
    title: 'Gà Rán Chuẩn Vị Hàn',
    aspect: 'aspect-[3/4]',
  },
  {
    url: '/static/food/roll-rice.jfif',
    title: 'Kimbap Cuộn Tay',
    aspect: 'aspect-[4/3]',
  },
  {
    url: '/static/food/vegetable.jfif',
    title: 'Rau Nấm & Thả Lẩu Tươi',
    aspect: 'aspect-[1/1]',
  },
  {
    url: '/static/food/drink.webp',
    title: 'Nước Ngọt Không Giới Hạn',
    aspect: 'aspect-[4/3]',
  },
];

export default function Gallery() {
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    playClickSound();
    setPhotoIndex(index);
  };

  const closeLightbox = () => {
    playClickSound();
    setPhotoIndex(null);
  };

  const nextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (photoIndex === null) return;
    playClickSound();
    setPhotoIndex((photoIndex + 1) % images.length);
  };

  const prevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (photoIndex === null) return;
    playClickSound();
    setPhotoIndex((photoIndex - 1 + images.length) % images.length);
  };

  return (
    <section className="relative min-h-screen py-24 bg-dookki-cream flex flex-col items-center justify-center px-4 overflow-hidden">
      <div className="absolute inset-0 paper-texture opacity-30 pointer-events-none" />
      
      <div className="text-center max-w-xl mb-16 z-10">
        <p className="font-sans text-[10px] uppercase tracking-[0.25em] text-dookki-orange font-bold mb-3">
          Moments & Flavors
        </p>
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-dookki-charcoal">
          Hương Vị Yêu Thích
        </h2>
        <div className="w-16 h-1 bg-dookki-orange mx-auto mt-4 rounded-full" />
      </div>

      {/* Masonry Grid (using columns to support varying heights naturally) */}
      <div className="w-full max-w-5xl columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4 z-10 px-2">
        {images.map((image, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            onClick={() => openLightbox(index)}
            className={`break-inside-avoid relative overflow-hidden rounded-2xl border border-dookki-gold/25 cursor-pointer group shadow-sm hover:shadow-lg transition-all duration-300 ${image.aspect}`}
          >
            {/* Image Tag */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image.url}
              alt={image.title}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            {/* Overlay Gradient on Hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-dookki-charcoal/80 via-dookki-charcoal/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
              <span className="font-sans text-[9px] uppercase tracking-widest text-dookki-orange-light font-bold mb-1">
                Dookki Album
              </span>
              <h4 className="font-serif text-base font-bold text-white flex items-center justify-between">
                <span>{image.title}</span>
                <Maximize2 className="w-4 h-4 text-dookki-orange-light shrink-0 ml-2" />
              </h4>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {photoIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-dookki-charcoal/95 backdrop-blur-md flex flex-col items-center justify-center p-4"
          >
            {/* Top Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all hover:scale-105"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Main Lightbox Card */}
            <div 
              className="relative max-w-4xl max-h-[75vh] w-full aspect-video flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Prev Arrow */}
              <button
                onClick={prevImage}
                className="absolute left-2 md:-left-16 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all hover:scale-105 z-10"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Image Frame with Swipe Support */}
              <motion.div
                key={photoIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(_, info) => {
                  if (info.offset.x > 100) prevImage();
                  else if (info.offset.x < -100) nextImage();
                }}
                className="w-full h-full flex flex-col items-center justify-center relative select-none cursor-grab active:cursor-grabbing"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={images[photoIndex].url}
                  alt={images[photoIndex].title}
                  className="max-h-[65vh] max-w-full rounded-xl border border-white/10 shadow-2xl object-contain pointer-events-none"
                />
                
                {/* Image caption */}
                <div className="text-center mt-4">
                  <h3 className="font-serif text-lg font-bold text-white">
                    {images[photoIndex].title}
                  </h3>
                  <span className="font-sans text-[10px] text-dookki-orange tracking-widest uppercase font-semibold">
                    {photoIndex + 1} / {images.length} • Swipe to Navigate
                  </span>
                </div>
              </motion.div>

              {/* Next Arrow */}
              <button
                onClick={nextImage}
                className="absolute right-2 md:-right-16 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all hover:scale-105 z-10"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
