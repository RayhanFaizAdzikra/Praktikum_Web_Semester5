// app/layout.js
import { Geist } from 'next/font/google';
import Navbar from '@/components/Navbar';
import './globals.css';

const geistSans = Geist({
  subsets: ['latin'],
});

export const metadata = {
  title: 'NimeList — Katalog Film & Anime',
  description: 'Katalog film dan anime sederhana menggunakan Next.js 16 dan App Router.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${geistSans.className} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Navbar />
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
          {children}
        </main>
        <footer className="border-t border-white/10">
          <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-slate-500 sm:flex-row sm:px-6">
            <p className="font-semibold text-slate-300">🎬 NimeList</p>
            <p>&copy; 2026 — Tugas Praktikum Web Modul 3</p>
          </div>
        </footer>
      </body>
    </html>
  );
}