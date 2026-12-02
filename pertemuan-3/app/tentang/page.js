// app/tentang/page.js
import Link from 'next/link';

const teknologi = [
  { nama: 'Next.js 16', ket: 'Framework dengan App Router dan Turbopack' },
  { nama: 'React', ket: 'Library komponen antarmuka' },
  { nama: 'Tailwind CSS', ket: 'Styling berbasis utility class' },
];

export default function TentangPage() {
  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
        <span className="text-4xl">📺</span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white">
          Tentang NimeList
        </h1>
        <p className="mt-3 max-w-2xl leading-relaxed text-slate-300">
          NimeList adalah katalog film dan anime sederhana yang dibuat sebagai
          tugas praktikum Next.js. Datanya disimpan secara lokal, sehingga
          fokus pembelajaran ada pada routing, layout, dan komponen.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {teknologi.map((item) => (
          <div
            key={item.nama}
            className="rounded-2xl border border-white/10 bg-white/5 p-5"
          >
            <h2 className="font-bold text-violet-200">{item.nama}</h2>
            <p className="mt-1 text-sm text-slate-400">{item.ket}</p>
          </div>
        ))}
      </div>

      <Link
        href="/anime"
        className="inline-block rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 transition hover:bg-violet-500"
      >
        Jelajahi Katalog
      </Link>
    </div>
  );
}