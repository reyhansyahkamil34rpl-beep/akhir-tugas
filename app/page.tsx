import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="pb-24 md:pb-0">
      <section className="relative w-full min-h-[calc(100vh-80px)] overflow-hidden bg-gradient-to-br from-amber-500 via-orange-500 to-amber-600 flex flex-col md:flex-row">

        {/* Teks Kiri */}
        <div className="w-full md:w-[54%] p-7 sm:p-10 md:p-16 z-10 flex flex-col justify-center items-start order-2 md:order-1">
          {/* Pill Badge ala iOS */}
          <div className="inline-flex items-center gap-2 bg-black/10 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-gray-900 mb-5">
            <span className="w-2 h-2 rounded-full bg-white animate-ping" />
            <span>Koleksi Terbaru 2026</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] text-gray-900 mb-4">
            Kumpulan Koleksi Baju
          </h1>

          <p className="text-base sm:text-lg text-gray-900/80 font-medium max-w-md leading-relaxed mb-8">
            Temukan berbagai pakaian untuk kebutuhan sehari-hari Anda di sini. Nyaman dipakai, simpel, dan modern.
          </p>

          {/* Tombol Aksi iOS Style */}
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/koleksi"
              className="bg-[#1C1C1E] hover:bg-black text-white font-semibold px-6 py-3.5 rounded-full shadow-lg transition active:scale-95"
            >
              Jelajahi Koleksi
            </Link>
            <Link
              href="/about"
              className="bg-white/85 hover:bg-white text-gray-900 font-semibold px-6 py-3.5 rounded-full shadow-sm backdrop-blur-md transition active:scale-95"
            >
              Tentang Kami
            </Link>
          </div>
        </div>

        {/* Gambar Kanan dengan Garis Miring (Responsif HP & Desktop) */}
        <div className="relative w-full h-[320px] sm:h-[380px] md:w-[58%] md:h-auto md:absolute md:right-0 md:top-0 md:bottom-0 overflow-hidden order-1 md:order-2">
          {/* Potongan miring hanya aktif di layar desktop agar di HP gambar tampil penuh & bersih */}
          <div
            className="relative w-full h-full bg-gray-100 md:[clip-path:polygon(16%_0,100%_0,100%_100%,0%_100%)]"
          >
            <Image
              src="/image/home1.jpe"
              alt="Foto Koleksi Baju"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent md:hidden" />
          </div>

          {/* Floating Glass Widget ala iOS di pojok kanan bawah gambar */}
          <div className="hidden sm:flex items-center gap-3 ios-glass px-4 py-3 rounded-2xl shadow-xl border border-white/60 absolute bottom-6 right-6 z-20">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center font-bold shadow-sm">
              👕
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                Daily Outfit
              </p>
              <p className="text-sm font-bold text-gray-900">
                Siap Pakai Setiap Hari
              </p>
            </div>
          </div>
        </div>

      </section>
    </main>
  );
}