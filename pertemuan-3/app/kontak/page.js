// app/kontak/page.js
import Link from 'next/link';

export default function KontakPage() {
  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
        <span className="text-4xl">💬</span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white">
          Kontak
        </h1>
        <p className="mt-3 max-w-2xl leading-relaxed text-slate-300">
          Punya saran judul anime atau menemukan data yang keliru? Hubungi
          pengelola NimeList lewat kontak di bawah ini.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <h2 className="font-bold text-white">Pengelola</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            <li>👤 Rayhan Faiz Adzikra</li>
            <li>🎓 Teknik Informatika, Universitas Pasundan</li>
            <li>✉️ rayhanfaiz@gmail.com</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <h2 className="font-bold text-white">Jam Respons</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            <li>Senin - Jumat: 09.00 - 17.00 WIB</li>
            <li>Sabtu - Minggu: Balasan menyusul</li>
          </ul>
        </div>
      </div>

      <Link
        href="/anime"
        className="inline-block rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 transition hover:bg-violet-500"
      >
        Kembali ke Katalog
      </Link>
    </div>
  );
}