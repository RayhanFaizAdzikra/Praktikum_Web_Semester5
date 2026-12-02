// components/TombolFavorit.jsx
'use client';

import { useState } from 'react';

export default function TombolFavorit({ judul }) {
  const [favorit, setFavorit] = useState(false);
  const [jumlahSuka, setJumlahSuka] = useState(128);

  function handleKlik() {
    if (favorit) {
      setFavorit(false);
      setJumlahSuka((prev) => prev - 1);
    } else {
      setFavorit(true);
      setJumlahSuka((prev) => prev + 1);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-4">
      <button
        type="button"
        onClick={handleKlik}
        className={`cursor-pointer rounded-xl px-5 py-2.5 text-sm font-semibold transition active:scale-95 ${
          favorit
            ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30 hover:bg-rose-700'
            : 'bg-violet-600 text-white shadow-lg shadow-violet-600/30 hover:bg-violet-500'
        }`}
      >
        {favorit ? '❤️ Masuk Favorit' : '🤍 Tambah ke Favorit'}
      </button>
      <span className="text-sm text-slate-400">
        <strong className="text-white">{jumlahSuka} orang</strong> menyukai{' '}
        {judul}
      </span>
    </div>
  );
}