// app/tentang/page.js
import Link from 'next/link';

const fitur = [
  {
    nama: 'Katalog Lengkap',
    ket: 'Jelajahi anime serial dan film pilihan lengkap dengan genre, studio, dan sinopsis.',
  },
  {
    nama: 'Cari dan Saring',
    ket: 'Temukan tontonan favorit dengan cepat lewat pencarian, tipe, dan genre.',
  },
  {
    nama: 'Simpan Favorit',
    ket: 'Tandai judul yang kamu suka agar mudah dicari lagi nanti.',
  },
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
          NimeList adalah tempat untuk menemukan anime dan film anime yang
          pas buat ditonton berikutnya. Semua judul dirangkum dengan ringkas,
          jadi kamu bisa memilih tanpa harus membuka banyak situs.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {fitur.map((item) => (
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