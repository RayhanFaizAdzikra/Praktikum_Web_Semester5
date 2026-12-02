// components/CariAnime.jsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { daftarAnime } from '@/data/anime';

export default function CariAnime() {
  const [kataKunci, setKataKunci] = useState('');
  const router = useRouter();

  function handleSubmit(e) {
    e.preventDefault();
    const kunci = kataKunci.trim().toLowerCase();
    if (kunci === '') return;

    const cocok = daftarAnime.find((anime) =>
      anime.judul.toLowerCase().includes(kunci),
    );

    if (cocok) {
      router.push(`/anime/${cocok.id}`);
    } else {
      // id tidak ada di data -> [id]/page.js memanggil notFound() -> halaman 404
      router.push(`/anime/${encodeURIComponent(kunci.replace(/\s+/g, '-'))}`);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-7 flex max-w-xl gap-2">
      <input
        type="text"
        value={kataKunci}
        onChange={(e) => setKataKunci(e.target.value)}
        placeholder="🔍 Cari judul anime, misal: Steins;Gate"
        className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-400 focus:border-violet-400/60 focus:ring-4 focus:ring-violet-500/20"
      />
      <button
        type="submit"
        className="cursor-pointer rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 transition hover:bg-violet-500"
      >
        Cari
      </button>
    </form>
  );
}