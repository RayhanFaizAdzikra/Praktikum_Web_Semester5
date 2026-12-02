// app/anime/[id]/page.js
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { daftarAnime } from '@/data/anime';
import AnimeCard from '@/components/AnimeCard';
import TombolFavorit from '@/components/TombolFavorit';

export function generateStaticParams() {
  return daftarAnime.map((anime) => ({ id: anime.id }));
}

export default async function DetailAnimePage({ params }) {
  const { id } = await params;
  const anime = daftarAnime.find((item) => item.id === id);

  if (!anime) {
    notFound();
  }

  const mirip = daftarAnime
    .filter(
      (item) =>
        item.id !== anime.id &&
        item.genre.some((g) => anime.genre.includes(g)),
    )
    .slice(0, 3);

  const infoSingkat = [
    { label: 'Studio', nilai: anime.studio },
    { label: 'Tahun', nilai: anime.tahun },
    { label: 'Durasi', nilai: anime.durasi },
    { label: 'Status', nilai: anime.status },
  ];

  return (
    <div className="space-y-10">
      <Link
        href="/anime"
        className="inline-flex items-center gap-1 text-sm font-medium text-slate-400 transition hover:text-white"
      >
        &larr; Kembali ke Katalog
      </Link>

      <article className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">
        <div className="grid md:grid-cols-[260px_1fr]">
          <div
            className={`flex items-center justify-center bg-linear-to-br p-10 ${anime.warna}`}
          >
            <span className="text-8xl drop-shadow-lg">{anime.ikon}</span>
          </div>

          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-slate-200">
                {anime.tipe}
              </span>
              <span className="rounded-full bg-amber-400/90 px-3 py-1 text-xs font-bold text-slate-900">
                ★ {anime.skor}
              </span>
              {anime.genre.map((g) => (
                <span
                  key={g}
                  className="rounded-full bg-violet-500/15 px-3 py-1 text-xs font-medium text-violet-200"
                >
                  {g}
                </span>
              ))}
            </div>

            <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-white">
              {anime.judul}
            </h1>

            <p className="mt-4 leading-relaxed text-slate-300">
              {anime.sinopsis}
            </p>

            <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {infoSingkat.map((info) => (
                <div
                  key={info.label}
                  className="rounded-xl border border-white/10 bg-black/20 p-3"
                >
                  <dt className="text-xs uppercase tracking-wide text-slate-500">
                    {info.label}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-white">
                    {info.nilai}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 border-t border-white/10 pt-6">
              <TombolFavorit judul={anime.judul} />
            </div>
          </div>
        </div>
      </article>

      {mirip.length > 0 && (
        <section>
          <h2 className="text-xl font-bold text-white">Mungkin Kamu Suka</h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-3">
            {mirip.map((item) => (
              <AnimeCard key={item.id} anime={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}