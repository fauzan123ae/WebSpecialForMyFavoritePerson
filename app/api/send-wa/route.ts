import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const body = await req.json();

  const { q1, q2, q3 } = body;

  const phone = '6281554301695';

  // 🔥 format pesan (kayak Laravel)
  let message = "Jawaban kamu ❤️\n\n";
  message += `1. ${q1 || '-'}\n`;
  message += `2. ${q2 || '-'}\n`;
  message += `3. ${q3 || '-'}\n`;

  // ✅ encode aman (server side)
  const encoded = encodeURIComponent(message);

  const waUrl = `https://wa.me/${phone}?text=${encoded}`;

  return NextResponse.json({ url: waUrl });
}