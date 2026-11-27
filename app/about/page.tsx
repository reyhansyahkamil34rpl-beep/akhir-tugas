import Image from "next/image";

// data koleksi baju)
const koleksiBaju = [
  {
    id: 1,
    nama: "Kemeja Casual Oversize",
    kategori: "Kemeja",
    harga: "Rp 149.000",
    deskripsi: "Bahan katun premium yang adem dan nyaman digunakan sehari-hari.",
    gambar: "/image/kemeja.webp",
  },
  {
    id: 2,
    nama: "batik lengan pendek",
    kategori: "Batik",
    harga: "Rp 89.000",
    deskripsi: "Motif batik modern yang cocok untuk acara santai maupun formal.",
    gambar: "/image/batik.jpe", 
  },
  {
    id: 3,
    nama: "Jaket Denim Vintage",
    kategori: "jaket",
    harga: "Rp 279.000",
    deskripsi: "Gaya klasik berkesan retro dengan bahan denim tebal berkualitas tinggi.",
    gambar: "/image/jaket.jpe", 
  },
  {
    id: 4,
    nama: "Celana Chino Slim Fit",
    kategori: "Celana",
    harga: "Rp 199.000",
    deskripsi: "Tampil rapi sekaligus santai dengan potongan yang pas di badan.",
    gambar: "/image/celana.jpe", 
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800 py-12 px-4 sm:px-6 lg:px-8">
      {/*heder*/}
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
          semua koleksi baju dan celana ku
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          aku punya berbagai baju dan celana yang lebih dari yang ada di sini
        </p>
      </div>

      {/*koleksi*/}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {koleksiBaju.map((baju) => (
          <div
            key={baju.id}
            className="bg-white rounded-xl shadow-sm hover:shadow-md border border-slate-200 overflow-hidden transition-all duration-300 flex flex-col group"
          >
            {/*foto baju*/}
            <div className="relative w-full h-64 bg-slate-100 overflow-hidden">
              <Image 
                src={baju.gambar}
                alt={baju.nama}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md text-white text-xs px-2.5 py-1 rounded-full font-medium">
                {baju.kategori}
              </span>
            </div>

            {/*keterangan*/}
            <div className="p-5 flex flex-col flex-grow justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900 mb-1 group-hover:text-indigo-600 transition-colors">
                  {baju.nama}
                </h2>
                <p className="text-sm text-slate-500 mb-3 line-clamp-2">
                  {baju.deskripsi}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-base font-semibold text-indigo-600">
                  {baju.harga}
                </span>
                <button className="text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-indigo-600 hover:text-white px-3 py-2 rounded-lg transition-colors">
                  Lihat Detail
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}