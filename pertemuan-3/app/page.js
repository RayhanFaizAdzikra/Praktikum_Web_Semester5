// app/page.js
import Link from 'next/link';
import { daftarAnime } from '@/data/anime';
import AnimeCard from '@/components/AnimeCard';
import CariAnime from '@/components/CariAnime';

export default function HomePage() {
  const animePilihan = [...daftarAnime]
    .sort((a, b) => b.skor - a.skor)
    .slice(0, 3);

  const totalSerial = daftarAnime.filter((a) => a.tipe === 'Serial').length;
  const totalFilm = daftarAnime.filter((a) => a.tipe === 'Film').length;

  const statistik = [
    { nilai: daftarAnime.length, label: 'Total Judul' },
    { nilai: totalSerial, label: 'Serial' },
    { nilai: totalFilm, label: 'Film' },
  ];

  return (
    <div className="space-y-14">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-linear-to-br from-violet-900/60 via-[#14102a] to-[#0b0b14] p-8 sm:p-12">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-fuchsia-500/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 left-10 h-56 w-56 rounded-full bg-sky-500/20 blur-3xl" />

        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-medium text-slate-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Katalog Film &amp; Anime
          </span>

          <h1 className="mt-5 max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
            Cari tontonan berikutnya di{' '}
            <span className="bg-linear-to-r from-violet-300 to-fuchsia-300 bg-clip-text text-transparent">
              NimeList
            </span>
          </h1>

          <p className="mt-4 max-w-xl leading-relaxed text-slate-300">
            Jelajahi daftar anime serial dan film pilihan lengkap dengan genre,
            studio, dan sinopsis singkat, lalu simpan favoritmu.
          </p>

          <CariAnime />

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/anime"
              className="rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 transition hover:bg-violet-500"
            >
              Buka Katalog
            </Link>
            <Link
              href="/tentang"
              className="rounded-xl border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Tentang Situs
            </Link>
          </div>

          <div className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-6">
            {statistik.map((item) => (
              <div key={item.label}>
                <p className="text-2xl font-bold text-white sm:text-3xl">
                  {item.nilai}
                </p>
                <p className="text-xs text-slate-400">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mb-5 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white">
              Skor Tertinggi
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Tiga judul dengan skor terbaik di katalog.
            </p>
          </div>
          <Link
            href="/anime"
            className="text-sm font-semibold text-violet-300 hover:underline"
          >
            Semua Judul &rarr;
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          {animePilihan.map((anime) => (
            <AnimeCard key={anime.id} anime={anime} />
          ))}
        </div>
      </section>
    </div>
  );
}