// components/AnimeCard.jsx
import Link from 'next/link';

export default function AnimeCard({ anime }) {
  return (
    <Link
      href={`/anime/${anime.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition duration-200 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-white/10 hover:shadow-xl hover:shadow-violet-900/20"
    >
      <div
        className={`relative flex h-36 items-center justify-center bg-linear-to-br ${anime.warna}`}
      >
        <span className="text-5xl transition duration-200 group-hover:scale-110">
          {anime.ikon}
        </span>
        <span className="absolute left-3 top-3 rounded-full bg-black/50 px-2.5 py-1 text-xs font-semibold text-slate-200 backdrop-blur">
          {anime.tipe}
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-amber-400/90 px-2.5 py-1 text-xs font-bold text-slate-900">
          ★ {anime.skor}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-bold leading-snug text-white">{anime.judul}</h3>
        <p className="mt-1 text-xs text-slate-400">
          {anime.studio} · {anime.tahun}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {anime.genre.map((g) => (
            <span
              key={g}
              className="rounded-full bg-violet-500/15 px-2.5 py-0.5 text-xs font-medium text-violet-200"
            >
              {g}
            </span>
          ))}
        </div>

        <span className="mt-auto pt-4 text-sm font-semibold text-violet-300">
          Lihat Detail{' '}
          <span className="inline-block transition group-hover:translate-x-1">
            &rarr;
          </span>
        </span>
      </div>
    </Link>
  );
}