// app/anime/layout.js
export default function AnimeLayout({ children }) {
  return (
    <section className="space-y-6">
      <div className="flex gap-3 rounded-2xl border border-amber-400/20 bg-amber-400/10 px-5 py-4">
        <span className="text-xl">💡</span>
        <div>
          <p className="text-sm font-semibold text-amber-200">
            Skor dan jumlah episode di katalog ini hanyalah data contoh untuk
            keperluan belajar.
          </p>
          <p className="mt-1 text-xs text-amber-200/70">
            Banner ini berasal dari Nested Layout (app/anime/layout.js), jadi
            muncul di halaman katalog maupun halaman detail.
          </p>
        </div>
      </div>
      {children}
    </section>
  );
}