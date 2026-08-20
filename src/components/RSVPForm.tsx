'use client';

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { playClickSound, playConfirmSound } from '@/utils/audio';
import { Download } from 'lucide-react';

const rsvpSchema = z.object({
  name: z.string().min(1, 'Vui lòng nhập tên của bạn'),
  phone: z.string().regex(/^(0[3|5|7|8|9])+([0-9]{8})$/, 'Số điện thoại không hợp lệ'),
  guests: z.number().min(1, 'Ít nhất 1 khách').max(10, 'Tối đa 10 khách'),
  message: z.string().optional(),
});

type RSVPFormData = z.infer<typeof rsvpSchema>;

interface RSVPFormProps {
  guestName: string;
}

export default function RSVPForm({ guestName }: RSVPFormProps) {
  const [willJoin, setWillJoin] = useState<boolean | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<RSVPFormData | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<RSVPFormData>({
    resolver: zodResolver(rsvpSchema),
    defaultValues: {
      name: guestName,
      guests: 1,
      message: '',
    },
  });

  // Keep name sync when guestName changes
  useEffect(() => {
    if (guestName) {
      setValue('name', guestName);
    }
  }, [guestName, setValue]);

  const handleSelection = (join: boolean) => {
    playClickSound();
    setWillJoin(join);

    if (join) {
      // Trigger Dookki themed confetti
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.7 },
        colors: ['#E95D2A', '#FF8357', '#C5A880', '#FCF9F2'],
      });
    }
  };

  const onSubmitForm = async (data: RSVPFormData) => {
    setIsSubmitting(true);
    playConfirmSound();
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    const rsvpData = {
      ...data,
      willJoin,
      submittedAt: new Date().toISOString(),
    };
    
    // Save to localStorage
    localStorage.setItem('dookki_rsvp', JSON.stringify(rsvpData));
    setSubmittedData(data);
    
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const handleDownloadCard = () => {
    playClickSound();
    if (!submittedData) return;

    const img = new Image();
    img.src = '/static/card-invite/template.jpg';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth || 800;
      canvas.height = img.naturalHeight || 1200;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const W = canvas.width;
      const H = canvas.height;

      // 1. Draw template image background
      ctx.drawImage(img, 0, 0, W, H);

      ctx.save();
      // Text shadow/glow for maximum legibility on template background
      ctx.shadowColor = 'rgba(255, 255, 255, 0.95)';
      ctx.shadowBlur = 12;
      
      // -- A. Title --
      ctx.fillStyle = '#E95D2A';
      ctx.font = `bold ${Math.round(W * 0.058)}px Times New Roman, Playfair Display, Georgia, serif`;
      ctx.textAlign = 'center';
      ctx.fillText('THIỆP MỜI THÂN MẬT', W / 2, H * 0.145);
      ctx.font = `bold ${Math.round(W * 0.028)}px Arial, Outfit, sans-serif`;
      ctx.fillStyle = '#1A1A1A';
      ctx.fillText('DOOKKI PARTY INVITATION', W / 2, H * 0.18);

      // Separator line
      ctx.strokeStyle = '#C5A880';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(W * 0.22, H * 0.21);
      ctx.lineTo(W * 0.78, H * 0.21);
      ctx.stroke();

      // -- B. Guest Name / Invitee --
      ctx.fillStyle = '#7F7F7F';
      ctx.font = `italic ${Math.round(W * 0.03)}px Times New Roman, Georgia, serif`;
      ctx.fillText('Trân trọng kính mời / Specially invited:', W / 2, H * 0.26);
      
      ctx.fillStyle = '#E95D2A';
      ctx.font = `bold ${Math.round(W * 0.075)}px Times New Roman, Playfair Display, Georgia, serif`;
      ctx.fillText(submittedData.name.toUpperCase(), W / 2, H * 0.325);

      // -- C. Information Box --
      const boxW = W * 0.82;
      const boxH = H * 0.29;
      const boxX = (W - boxW) / 2;
      const boxY = H * 0.395;

      ctx.fillStyle = 'rgba(255, 251, 245, 0.94)';
      ctx.strokeStyle = '#C5A880';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(boxX, boxY, boxW, boxH, 18);
      ctx.fill();
      ctx.stroke();

      // Write details inside information box with larger fonts
      ctx.textAlign = 'left';
      let detailY = boxY + 50;
      const detailSpacing = 68;

      const drawBoxDetail = (label: string, value: string, isOrangeValue = false) => {
        ctx.fillStyle = '#7F7F7F';
        ctx.font = `bold ${Math.round(W * 0.023)}px Arial, Outfit, sans-serif`;
        ctx.fillText(label, boxX + 45, detailY);

        ctx.fillStyle = isOrangeValue ? '#E95D2A' : '#1A1A1A';
        ctx.font = `bold ${Math.round(W * 0.028)}px Arial, Outfit, sans-serif`;
        ctx.fillText(value, boxX + 45, detailY + 28);
        detailY += detailSpacing;
      };

      drawBoxDetail('Thời gian / Date & Time:', '18h00 - Thứ Năm, ngày 27/08/2026');
      drawBoxDetail('Địa điểm / Venue:', 'Dookki Nguyễn Gia Trí - 139 Nguyễn Gia Trí');
      drawBoxDetail('Số lượng khách / Party Size:', `${submittedData.guests || 1} người đi cùng`);
      drawBoxDetail('Dress Code:', 'Cam & Trắng/Kem (Signature Orange & White)', true);

      // -- D. Sweet Wishes --
      ctx.textAlign = 'center';
      ctx.fillStyle = '#1A1A1A';
      ctx.font = `italic ${Math.round(W * 0.03)}px Times New Roman, Georgia, serif`;
      ctx.fillText('“Cùng sẻ chia nồi lẩu ấm nồng, thắt chặt tình cảm ngọt ngào.”', W / 2, H * 0.74);
      ctx.fillStyle = '#E95D2A';
      ctx.font = `bold ${Math.round(W * 0.028)}px Arial, Outfit, sans-serif`;
      ctx.fillText('Sự hiện diện của bạn là niềm hạnh phúc lớn của tụi mình!', W / 2, H * 0.785);

      // -- E. RSVP Status Stamp (Pill Capsule at the bottom) --
      const capsuleW = W * 0.6;
      const capsuleH = H * 0.055;
      const capsuleX = (W - capsuleW) / 2;
      const capsuleY = H * 0.845;
      
      ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
      ctx.strokeStyle = willJoin ? '#16A34A' : '#DC2626';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(capsuleX, capsuleY, capsuleW, capsuleH, 30);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = willJoin ? '#16A34A' : '#DC2626';
      ctx.font = `bold ${Math.round(W * 0.028)}px Arial, Outfit, sans-serif`;
      ctx.fillText(willJoin ? '✓ ĐÃ XÁC NHẬN SẼ THAM DỰ' : '✗ TIẾC QUÁ, VẮNG MẶT', W / 2, capsuleY + capsuleH * 0.62);

      ctx.restore();

      // Trigger download
      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `Thiep_Moi_Dookki_${submittedData.name.replace(/\s+/g, '_')}.png`;
      link.href = url;
      link.click();
    };
  };

  return (
    <section className="relative min-h-screen py-24 bg-[#FAF7F0] flex flex-col items-center justify-center px-4 overflow-hidden">
      <div className="absolute inset-0 paper-texture opacity-30 pointer-events-none" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-dookki-gold/30 to-transparent" />

      <AnimatePresence mode="wait">
        {!isSubmitted ? (
          <motion.div
            key="rsvp-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full max-w-xl bg-white border border-dookki-gold/30 rounded-2xl p-8 md:p-12 shadow-xl relative overflow-hidden"
          >
            {/* Header */}
            <div className="text-center mb-8">
              <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-dookki-orange font-bold">
                Join The Table
              </span>
              <h2 className="font-serif text-3xl font-bold text-dookki-charcoal mt-2">
                Xác Nhận Tham Dự
              </h2>
              <div className="w-12 h-0.5 bg-dookki-orange mx-auto mt-3 rounded-full" />
            </div>

            {willJoin === null ? (
              /* Selection Screen */
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-6"
              >
                <p className="font-sans text-dookki-gray text-sm md:text-base mb-8">
                  Chào mừng <span className="font-semibold text-dookki-orange">{guestName}</span>! Bạn sẽ đến chung vui cùng đại tiệc buffet lẩu tteokbokki của tụi mình chứ?
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => handleSelection(true)}
                    className="py-5 bg-dookki-orange hover:bg-dookki-orange-dark text-white rounded-xl font-sans font-semibold tracking-wider transition-all duration-300 shadow-md shadow-dookki-orange/20 hover:shadow-dookki-orange/30 transform hover:-translate-y-0.5"
                  >
                    THAM GIA 🥳
                  </button>
                  <button
                    onClick={() => handleSelection(false)}
                    className="py-5 bg-white hover:bg-dookki-cream-dark text-dookki-charcoal border border-dookki-gold/40 rounded-xl font-sans font-semibold tracking-wider transition-all duration-300 hover:border-dookki-orange/30 transform hover:-translate-y-0.5"
                  >
                    TIẾC QUÁ, KHÔNG THỂ 🥺
                  </button>
                </div>
              </motion.div>
            ) : (
              /* RSVP Form Screen */
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Greeting banner based on selection */}
                <div className="text-center p-4 rounded-xl bg-dookki-orange/5 border border-dookki-orange/10 mb-6">
                  {willJoin ? (
                    <p className="font-serif italic text-dookki-orange text-base">
                      &ldquo;Tuyệt vời! Chúng mình rất mong chờ được đón tiếp bạn ❤️&rdquo;
                    </p>
                  ) : (
                    <p className="font-serif italic text-dookki-gray text-base">
                      &ldquo;Tiếc quá! Hẹn bạn vào một dịp họp mặt buffet lần sau nha ❤️&rdquo;
                    </p>
                  )}
                </div>

                <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-5">
                  <div>
                    <label className="block font-sans text-xs font-semibold text-dookki-charcoal mb-1.5">
                      Tên của bạn
                    </label>
                    <input
                      type="text"
                      {...register('name')}
                      className="w-full px-4 py-3 border border-dookki-cream-dark focus:border-dookki-orange bg-white rounded-lg font-sans outline-none transition-colors text-sm shadow-sm"
                    />
                    {errors.name && (
                      <span className="text-red-500 text-xs mt-1 block font-sans">
                        {errors.name.message}
                      </span>
                    )}
                  </div>

                  <div>
                    <label className="block font-sans text-xs font-semibold text-dookki-charcoal mb-1.5">
                      Số điện thoại
                    </label>
                    <input
                      type="tel"
                      placeholder="Ví dụ: 0987654321"
                      {...register('phone')}
                      className="w-full px-4 py-3 border border-dookki-cream-dark focus:border-dookki-orange bg-white rounded-lg font-sans outline-none transition-colors text-sm shadow-sm"
                    />
                    {errors.phone && (
                      <span className="text-red-500 text-xs mt-1 block font-sans">
                        {errors.phone.message}
                      </span>
                    )}
                  </div>

                  {willJoin && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="overflow-hidden"
                    >
                      <label className="block font-sans text-xs font-semibold text-dookki-charcoal mb-1.5">
                        Số lượng khách đi cùng
                      </label>
                      <select
                        {...register('guests', { valueAsNumber: true })}
                        className="w-full px-4 py-3 border border-dookki-cream-dark focus:border-dookki-orange bg-white rounded-lg font-sans outline-none transition-colors text-sm shadow-sm"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                          <option key={num} value={num}>
                            {num} người
                          </option>
                        ))}
                      </select>
                    </motion.div>
                  )}

                  <div>
                    <label className="block font-sans text-xs font-semibold text-dookki-charcoal mb-1.5">
                      Lời nhắn / Lựa chọn món ăn
                    </label>
                    <textarea
                      placeholder="Bạn có ghi chú gì đặc biệt (ví dụ: ăn chay, không cay, v.v.) không?"
                      rows={3}
                      {...register('message')}
                      className="w-full px-4 py-3 border border-dookki-cream-dark focus:border-dookki-orange bg-white rounded-lg font-sans outline-none transition-colors text-sm shadow-sm resize-none"
                    />
                  </div>

                  <div className="flex space-x-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setWillJoin(null)}
                      className="px-5 py-3 border border-dookki-cream-dark hover:bg-dookki-cream text-dookki-gray rounded-lg font-sans font-semibold text-xs tracking-wider transition-colors"
                    >
                      Quay Lại
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 py-3 bg-dookki-orange hover:bg-dookki-orange-dark text-white rounded-lg font-sans font-semibold text-xs tracking-widest uppercase transition-all shadow-md hover:shadow-lg disabled:bg-dookki-cream-dark disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          <span>Đang gửi...</span>
                        </>
                      ) : (
                        <span>Gửi phản hồi</span>
                      )}
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </motion.div>
        ) : (
          /* Thank You Screen */
          <motion.div
            key="thankyou-card"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-xl bg-dookki-charcoal border border-dookki-gold/30 rounded-2xl p-8 md:p-12 shadow-2xl relative overflow-hidden text-center text-white"
          >
            {/* Firefly Ambient effect */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
              <div className="absolute top-10 left-10 w-2 h-2 rounded-full bg-dookki-orange-light animate-float-slow" />
              <div className="absolute bottom-20 right-10 w-2 h-2 rounded-full bg-dookki-orange-light animate-float-medium" style={{ animationDelay: '1s' }} />
              <div className="absolute top-1/2 left-2/3 w-1.5 h-1.5 rounded-full bg-dookki-orange-light animate-float-slow" style={{ animationDelay: '2.5s' }} />
            </div>

            <div className="relative z-10 py-6">
              <span className="font-serif text-3xl block mb-2">❤️</span>
              <h2 className="font-serif text-3xl font-bold text-white mb-2">
                Cảm Ơn Bạn!
              </h2>
              <p className="font-sans text-dookki-gray text-xs md:text-sm mb-4 leading-relaxed">
                Phản hồi RSVP của bạn đã được lưu lại thành công.
              </p>
              
              <div className="w-16 h-px bg-dookki-gold/30 mx-auto mb-4" />

              {willJoin ? (
                <>
                  <p className="font-sans text-dookki-orange-light text-xs font-medium leading-relaxed px-4 mb-4">
                    Đại gia đình Dookki đang vô cùng náo nức chuẩn bị đón chờ bạn! Hãy tải tấm thiệp mời kỷ niệm bên dưới nhé.
                  </p>

                  {/* Greeting Card Preview */}
                  <div className="w-full max-w-xs mx-auto rounded-xl shadow-2xl border border-dookki-gold/30 my-4 relative overflow-hidden aspect-[2/3] text-dookki-charcoal select-none">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img 
                      src="/static/card-invite/template.jpg" 
                      alt="Greeting Card Template" 
                      className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none" 
                    />
                    
                    {/* Overlaid details in absolute positions */}
                    <div className="absolute inset-0 z-10 p-4">
                      {/* Top Header Title (Y = 14.5%) */}
                      <div className="absolute top-[13.5%] left-0 right-0 text-center">
                        <span className="font-serif text-base sm:text-lg font-bold text-dookki-orange uppercase block drop-shadow-[0_1.5px_3px_rgba(255,255,255,0.95)]">
                          Thiệp Mời Thân Mật
                        </span>
                        <span className="font-sans text-[8px] tracking-wider text-dookki-charcoal uppercase block mt-0.5 font-semibold">
                          Dookki Party Invitation
                        </span>
                      </div>

                      {/* Guest Name Section (Y = 32.5%) */}
                      <div className="absolute top-[28%] left-0 right-0 text-center">
                        <span className="font-serif text-[9px] sm:text-[10px] italic text-dookki-gray block drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]">Trân trọng kính mời:</span>
                        <span className="font-serif text-xl sm:text-2xl font-bold text-dookki-orange uppercase drop-shadow-[0_2px_4px_rgba(255,255,255,0.95)] truncate block px-4 mt-0.5">
                          {submittedData?.name || guestName}
                        </span>
                      </div>
                      
                      {/* Information Details Card Box (Y = 39.5%) */}
                      <div className="absolute top-[39.5%] left-1/2 -translate-x-1/2 bg-white/92 backdrop-blur-xs px-4 py-3 rounded-xl border border-dookki-gold/20 shadow-md text-left space-y-1.5 text-[9px] sm:text-[10.5px] w-[86%] mx-auto leading-relaxed">
                        <div className="flex justify-between">
                          <span className="font-semibold text-dookki-gray">Thời gian:</span>
                          <span className="font-bold">18h00 - 27/08/2026</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-semibold text-dookki-gray">Địa điểm:</span>
                          <span className="font-bold truncate pl-2 max-w-[70%]">139 Nguyễn Gia Trí, HCM</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-semibold text-dookki-gray">Số lượng:</span>
                          <span className="font-bold">{submittedData?.guests || 1} người đi cùng</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-semibold text-dookki-gray">Dress code:</span>
                          <span className="font-bold text-dookki-orange">Cam & Trắng/Kem</span>
                        </div>
                      </div>

                      {/* Sweet Wishes Section (Y = 74%) */}
                      <div className="absolute top-[73%] left-0 right-0 text-center px-4">
                        <p className="font-serif text-[8.5px] sm:text-[9.5px] italic text-dookki-charcoal/90 drop-shadow-[0_1.5px_3px_rgba(255,255,255,0.95)] leading-tight">
                          “Cùng sẻ chia nồi lẩu ấm nồng, thắt chặt tình cảm ngọt ngào.”
                        </p>
                        <p className="font-sans text-[8px] sm:text-[9px] font-bold text-dookki-orange mt-1.5 drop-shadow-[0_1.5px_3px_rgba(255,255,255,0.95)]">
                          Sự hiện diện của bạn là niềm hạnh phúc lớn của tụi mình!
                        </p>
                      </div>

                      {/* Bottom RSVP Confirmation Stamp (Y = 85.5%) */}
                      <div className="absolute top-[85.5%] left-1/2 -translate-x-1/2 w-full flex justify-center">
                        <div className={`flex items-center space-x-1 px-4 py-1.5 rounded-full border shadow-md bg-white/95 ${willJoin ? 'border-green-300 text-green-600' : 'border-red-300 text-red-600'}`}>
                          <span className="font-sans text-[9px] sm:text-[10px] uppercase tracking-wider font-bold">
                            {willJoin ? '✓ Đã Xác Nhận Sẽ Tham Dự' : '✗ Tiếc Quá, Vắng Mắt'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleDownloadCard}
                    className="mt-4 w-full max-w-xs mx-auto py-3 bg-dookki-orange hover:bg-dookki-orange-dark text-white rounded-xl font-sans font-semibold tracking-wider transition-all duration-300 shadow-md shadow-dookki-orange/20 hover:shadow-dookki-orange/30 flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>TẢI THIỆP KỶ NIỆM (PNG)</span>
                  </button>
                </>
              ) : (
                <p className="font-sans text-dookki-gray text-sm leading-relaxed px-4">
                  Rất tiếc vì không thể tụ tập cùng bạn lần này. Chúng mình sẽ giữ phần lẩu ngon nhất cho cuộc gặp gỡ tiếp theo nhé!
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
