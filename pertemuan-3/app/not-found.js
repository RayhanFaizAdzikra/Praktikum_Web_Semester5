// app/not-found.js
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg rounded-3xl border border-white/10 bg-white/5 p-10 text-center">
      <p className="text-6xl">👻</p>
      <p className="mt-4 bg-linear-to-r from-violet-300 to-fuchsia-300 bg-clip-text text-6xl font-extrabold text-transparent">
        404
      </p>
      <h1 className="mt-3 text-xl font-bold text-white">
        Halaman atau Judul Tidak Ditemukan
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-400">
        Alamat yang kamu buka tidak tersedia, atau judul anime yang dicari
        tidak ada di katalog.
      </p>
      <Link
        href="/anime"
        className="mt-6 inline-block rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 transition hover:bg-violet-500"
      >
        Kembali ke Katalog
      </Link>
    </div>
  );
}