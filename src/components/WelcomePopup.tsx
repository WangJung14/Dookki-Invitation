'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { playClickSound, playConfirmSound } from '@/utils/audio';

interface WelcomePopupProps {
  onNameSubmit: (name: string) => void;
}

export default function WelcomePopup({ onNameSubmit }: WelcomePopupProps) {
  const [name, setName] = useState('');
  const [storedName, setStoredName] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const localName = localStorage.getItem('dookki_guest_name');
    if (localName) {
      setStoredName(localName);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    playConfirmSound();
    localStorage.setItem('dookki_guest_name', name.trim());
    onNameSubmit(name.trim());
  };

  const handleUseExisting = () => {
    if (!storedName) return;
    playConfirmSound();
    onNameSubmit(storedName);
  };

  const handleChangeName = () => {
    playClickSound();
    setStoredName(null);
    setName('');
  };

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 overflow-hidden">
      {/* Crisp Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center" 
        style={{ backgroundImage: `url('/static/background/bg-wd.jpg')` }}
      />
      {/* Subtle dark overlay for readability without any blur */}
      <div className="absolute inset-0 bg-black/25 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: -20 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md overflow-hidden rounded-2xl border border-dookki-gold/30 bg-dookki-cream p-8 shadow-2xl paper-texture relative z-10"
      >
        {/* Pot Steam Accent */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 flex justify-center space-x-1.5 pt-4">
          <span className="w-1.5 h-6 bg-dookki-orange/15 rounded-full animate-steam-slow" />
          <span className="w-1.5 h-8 bg-dookki-orange/20 rounded-full animate-steam-medium" style={{ animationDelay: '1s' }} />
          <span className="w-1.5 h-5 bg-dookki-orange/15 rounded-full animate-steam-slow" style={{ animationDelay: '0.5s' }} />
        </div>

        <div className="text-center mt-6">
          {/* Logo Brand Vibe */}
          <motion.div
            initial={{ rotate: -5 }}
            animate={{ rotate: 5 }}
            transition={{ repeat: Infinity, repeatType: 'reverse', duration: 3, ease: 'easeInOut' }}
            className="inline-block px-4 py-1.5 bg-dookki-orange text-white font-sans text-xs uppercase tracking-widest rounded-full shadow-md font-semibold mb-6"
          >
            Dookki Dookki • 두끼
          </motion.div>

          <AnimatePresence mode="wait">
            {storedName ? (
              <motion.div
                key="welcome-back"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <h1 className="font-serif text-3xl font-bold tracking-tight text-dookki-charcoal mb-3">
                  Rất vui được gặp lại!
                </h1>
                <p className="font-sans text-dookki-gray text-sm mb-8 px-4 leading-relaxed">
                  Chào mừng trở lại, <span className="font-semibold text-dookki-orange">{storedName}</span>. Bạn đã sẵn sàng khám phá tấm thư mời đặc biệt này chưa?
                </p>

                <div className="space-y-3">
                  <button
                    onClick={handleUseExisting}
                    className="w-full py-4 bg-dookki-orange hover:bg-dookki-orange-dark text-white rounded-xl font-sans font-semibold tracking-wider transition-all duration-300 shadow-lg shadow-dookki-orange/20 hover:shadow-dookki-orange/30 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center space-x-2"
                  >
                    <span>Mở thư mời ngay</span>
                  </button>
                  <button
                    onClick={handleChangeName}
                    className="w-full py-3 bg-transparent hover:bg-dookki-orange/5 text-dookki-gray hover:text-dookki-orange rounded-xl font-sans text-xs tracking-wider transition-all duration-300"
                  >
                    Không phải tôi? Đổi tên
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="new-guest"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <h1 className="font-serif text-3xl font-bold tracking-tight text-dookki-charcoal mb-3">
                  Lời Mời Đặc Biệt
                </h1>
                <p className="font-sans text-dookki-gray text-sm mb-6 leading-relaxed">
                  Để trải nghiệm thư mời cá nhân hoá trọn vẹn nhất, xin vui lòng cho chúng tôi biết quý danh của bạn nhé.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="relative group">
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                      }}
                      placeholder="Nhập tên của bạn..."
                      required
                      className="w-full px-5 py-4 border border-dookki-cream-dark focus:border-dookki-orange rounded-xl bg-white text-dookki-charcoal placeholder-dookki-gray/60 font-sans outline-none transition-all duration-300 text-center text-lg shadow-sm focus:shadow-md"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-0.5 bg-dookki-orange transform scale-x-0 group-focus-within:scale-x-100 transition-transform duration-300 origin-center rounded-b-xl" />
                  </div>

                  <button
                    type="submit"
                    disabled={!name.trim()}
                    className={`w-full py-4 rounded-xl font-sans font-semibold tracking-wider transition-all duration-300 shadow-md flex items-center justify-center space-x-2 ${name.trim()
                      ? 'bg-dookki-orange hover:bg-dookki-orange-dark text-white shadow-dookki-orange/20 hover:shadow-dookki-orange/30 transform hover:-translate-y-0.5'
                      : 'bg-dookki-cream-dark text-dookki-gray cursor-not-allowed'
                      }`}
                  >
                    <span>Đến với bữa tiệc</span>
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
