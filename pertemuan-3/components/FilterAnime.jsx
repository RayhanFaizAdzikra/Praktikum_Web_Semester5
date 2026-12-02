// components/FilterAnime.jsx
'use client';

import { useState } from 'react';
import AnimeCard from '@/components/AnimeCard';

const daftarTipe = ['Semua', 'Serial', 'Film'];

export default function FilterAnime({ daftarAnime, semuaGenre }) {
  const [tipeAktif, setTipeAktif] = useState('Semua');
  const [genreAktif, setGenreAktif] = useState('Semua');
  const [kataKunci, setKataKunci] = useState('');

  const animeTampil = daftarAnime.filter((anime) => {
    const cocokTipe = tipeAktif === 'Semua' || anime.tipe === tipeAktif;
    const cocokGenre =
      genreAktif === 'Semua' || anime.genre.includes(genreAktif);
    const kunci = kataKunci.trim().toLowerCase();
    const cocokKunci =
      kunci === '' ||
      anime.judul.toLowerCase().includes(kunci) ||
      anime.studio.toLowerCase().includes(kunci);
    return cocokTipe && cocokGenre && cocokKunci;
  });

  return (
    <div className="mt-6">
      <input
        type="text"
        value={kataKunci}
        onChange={(e) => setKataKunci(e.target.value)}
        placeholder="🔍 Cari judul atau studio..."
        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-violet-400/60 focus:ring-4 focus:ring-violet-500/20"
      />

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <div className="flex gap-2">
          {daftarTipe.map((tipe) => (
            <button
              key={tipe}
              type="button"
              onClick={() => setTipeAktif(tipe)}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition ${
                tipeAktif === tipe
                  ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/30'
                  : 'border border-white/10 text-slate-300 hover:bg-white/5'
              }`}
            >
              {tipe}
            </button>
          ))}
        </div>

        <select
          value={genreAktif}
          onChange={(e) => setGenreAktif(e.target.value)}
          className="cursor-pointer rounded-full border border-white/10 bg-[#14141f] px-4 py-1.5 text-sm text-slate-200 outline-none focus:border-violet-400/60"
        >
          <option value="Semua">Semua Genre</option>
          {semuaGenre.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </div>

      <p className="mt-5 text-xs font-medium text-slate-500">
        Menampilkan {animeTampil.length} dari {daftarAnime.length} judul
      </p>

      {animeTampil.length > 0 ? (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {animeTampil.map((anime) => (
            <AnimeCard key={anime.id} anime={anime} />
          ))}
        </div>
      ) : (
        <div className="mt-4 rounded-2xl border border-dashed border-white/15 p-10 text-center">
          <p className="text-3xl">📭</p>
          <p className="mt-3 font-semibold text-white">Judul tidak ditemukan</p>
          <p className="mt-1 text-sm text-slate-400">
            Coba ganti kata kunci, tipe, atau genre.
          </p>
        </div>
      )}
    </div>
  );
}