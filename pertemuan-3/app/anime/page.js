// app/anime/page.js
import { daftarAnime, semuaGenre } from '@/data/anime';
import FilterAnime from '@/components/FilterAnime';

export default function KatalogAnimePage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold tracking-tight text-white">
        Katalog Anime
      </h1>
      <p className="mt-2 text-sm text-slate-400">
        Cari dan saring judul berdasarkan tipe atau genre, lalu buka detailnya.
      </p>

      <FilterAnime daftarAnime={daftarAnime} semuaGenre={semuaGenre} />
    </div>
  );
}