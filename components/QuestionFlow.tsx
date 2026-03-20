'use client';

import { useState } from 'react';

export default function QuestionFlow() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({
    q1: '',
    q2: '',
    q3: '',
  });

  const phoneNumber = '6281554301695'; // 🔥 GANTI NOMOR KAMU (pakai 62)

  const handleNext = () => {
    if (step < 2) {
      setStep(step + 1);
    } else {
      sendToWhatsApp();
    }
  };

const sendToWhatsApp = async () => {
  try {
    const res = await fetch('/api/send-wa', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(answers),
    });

    const data = await res.json();

    // 🔥 redirect dari frontend
    window.location.href = data.url;
  } catch (err) {
    console.error(err);
    alert('Gagal kirim ke WhatsApp 😢');
  }
};

  const questions = [
    'Kamu sayang aku gak? 🥺',
    'Seberapa sayang kamu sama aku? 💖',
    'Mau sama aku terus kan? 😳',
  ];

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#060010] text-white px-6 text-center">

      <h1 className="text-2xl sm:text-4xl mb-6 font-playfair">
        {questions[step]}
      </h1>

      <input
        type="text"
        value={Object.values(answers)[step]}
        onChange={(e) =>
          setAnswers({
            ...answers,
            [`q${step + 1}`]: e.target.value,
          })
        }
        className="px-4 py-3 rounded-lg text-black w-full max-w-md mb-6"
        placeholder="Jawab disini yaa..."
      />

      <button
        onClick={handleNext}
        className="px-6 py-3 bg-pink-500 rounded-full hover:scale-105 transition"
      >
        {step === 2 ? 'Kirim ❤️' : 'Lanjut 💕'}
      </button>
    </div>
  );
}