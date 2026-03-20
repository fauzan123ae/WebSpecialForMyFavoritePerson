'use client';

import { useState } from 'react';
import DomeGallery from '@/components/DomeGallery';
import InteractionFlow from '@/components/InteractionFlow';
import StartScreen from '@/components/StartScreen';

export default function Home() {
  const [step, setStep] = useState<'interaction' | 'start' | 'gallery'>('interaction');
  const [showThanks, setShowThanks] = useState(false);

  const userImages = [
    '/1.jpeg','/2.jpeg','/3.jpeg','/4.jpeg','/5.jpeg',
    '/6.jpeg','/7.jpeg','/8.jpeg','/9.jpeg','/10.jpeg',
    '/11.jpeg','/12.jpeg','/13.jpeg','/14.jpeg','/15.jpeg',
  ];

  return (
    <main className="w-screen h-screen bg-[#060010] relative overflow-hidden">

      {/* 💖 STEP 1 */}
      {step === 'interaction' && (
        <InteractionFlow onFlowComplete={() => setStep('start')} />
      )}

      {/* 🔥 STEP 2 */}
      {step === 'start' && (
        <StartScreen onStart={() => setStep('gallery')} />
      )}

      {/* 🎆 STEP 3 */}
      {step === 'gallery' && (
        <>
          {/* 🎵 AUDIO */}
          <audio src="/masih.mp3" autoPlay loop />

          <DomeGallery
            images={userImages}
            fit={0.8}
            minRadius={600}
            maxVerticalRotationDeg={0}
            segments={34}
            dragDampening={2}
            grayscale={false}
            autoRotationSpeed={0.1}
          />

          {/* 🔘 BUTTON COBA PENCET */}
          <button
            onClick={() => setShowThanks(true)}
            className="fixed bottom-6 right-6 z-50 bg-pink-500 px-6 py-3 rounded-full shadow-lg text-white hover:scale-110 transition"
          >
            Coba Pencet ❤️
          </button>
        </>
      )}

      {/* 💖 POPUP TERIMA KASIH */}
      {showThanks && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/80 text-white text-center px-6">

          <h1 className="text-3xl sm:text-5xl font-playfair mb-6 animate-pulse">
            Terima Kasih ❤️
          </h1>

          <p className="max-w-md text-lg opacity-90 mb-8 leading-relaxed">
            Makasih yaa udah mau buka ini semua... 🥺  
            Aku cuma mau kamu tau, kamu itu berarti banget buat aku 💖  
            Semoga kita bisa terus bareng yaa ✨
          </p>

          <button
            onClick={() => setShowThanks(false)}
            className="px-6 py-3 bg-pink-500 rounded-full hover:scale-105 transition"
          >
            Tutup 💕
          </button>
        </div>
      )}

    </main>
  );
}