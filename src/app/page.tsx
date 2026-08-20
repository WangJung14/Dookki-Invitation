'use client';

import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import WelcomePopup from '@/components/WelcomePopup';
import Envelope from '@/components/Envelope';
import SmoothScroll from '@/components/SmoothScroll';
import InvitationCard from '@/components/InvitationCard';
import EventInfo from '@/components/EventInfo';
import Gallery from '@/components/Gallery';
import Countdown from '@/components/Countdown';
import RSVPForm from '@/components/RSVPForm';
import AudioControl from '@/components/AudioControl';

export default function Home() {
  const [guestName, setGuestName] = useState('');
  const [step, setStep] = useState<'welcome' | 'envelope' | 'main'>('welcome');
  const [playMusic, setPlayMusic] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="relative min-h-screen">
      <AnimatePresence mode="wait">
        {step === 'welcome' && (
          <WelcomePopup
            key="welcome"
            onNameSubmit={(name) => {
              setGuestName(name);
              setStep('envelope');
              // Audio context will be initialized on submission click, starting background music
              setPlayMusic(true);
            }}
          />
        )}

        {step === 'envelope' && (
          <Envelope
            key="envelope"
            guestName={guestName}
            onOpen={() => {
              setStep('main');
            }}
          />
        )}
      </AnimatePresence>

      {step === 'main' && (
        <div className="relative">
          <SmoothScroll />
          <InvitationCard guestName={guestName} />
          <EventInfo />
          <Gallery />
          <Countdown />
          <RSVPForm guestName={guestName} />
        </div>
      )}

      {/* Floating Audio controller (keeps running once activated) */}
      <AudioControl playMusic={playMusic} />
    </main>
  );
}
