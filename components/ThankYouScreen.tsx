'use client';

export default function ThankYouScreen({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/70 backdrop-blur-md text-white text-center px-6">

      <h1 className="text-3xl sm:text-5xl font-playfair mb-6">
        Terima Kasih ❤️
      </h1>

      <p className="max-w-md text-lg opacity-80 mb-8">
        Makasih yaa udah mau lihat ini semua...  
        Kamu itu berarti banget buat aku 💖
      </p>

      <button
        onClick={onClose}
        className="px-6 py-3 bg-pink-500 rounded-full hover:scale-105 transition"
      >
        Tutup 💕
      </button>
    </div>
  );
}