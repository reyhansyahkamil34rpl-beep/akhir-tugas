const iconProps = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    viewBox: "0 0 24 24",
    "aria-hidden": true as const,
};

const Mail = ({ className }: { className?: string }) => (
    <svg {...iconProps} className={className}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
);
const Phone = ({ className }: { className?: string }) => (
    <svg {...iconProps} className={className}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" /></svg>
);
const MapPin = ({ className }: { className?: string }) => (
    <svg {...iconProps} className={className}><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>
);
const Clock = ({ className }: { className?: string }) => (
    <svg {...iconProps} className={className}><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
);
const Send = ({ className }: { className?: string }) => (
    <svg {...iconProps} className={className}><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></svg>
);

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-slate-50 text-slate-800 py-12 px-4 sm:px-6 lg:px-8">

            {/*heder*/}
            <div className="max-w-4xl mx-auto text-center mb-12">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
                    Hubungi Kami
                </h1>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                    Punya pertanyaan tentang produk, ukuran, atau pemesanan? Kami siap membantu Anda.
                </p>
            </div>

            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/*informasi*/}
                <div className="bg-white rounded-4xl p-6 sm:p-8 shadow-sm border border-slate-800 flex flex-col justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-6">
                            Informasi Kontak
                        </h2>

                        <div className="space-y-6">
                            {/*alamt*/}
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-slate-900">Alamat Toko</h3>
                                    <p className="text-sm text-slate-600 mt-0.5">
                                        Jl. SMK TELKOM MALANG, Indonesia
                                    </p>
                                </div>
                            </div>

                            {/*stelpon*/}
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-slate-900">WhatsApp / Telepon</h3>
                                    <p className="text-sm text-slate-600 mt-0.5">+62 1992 MOKLET</p>
                                </div>
                            </div>

                            {/*imel*/}
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-slate-900">Email Support</h3>
                                    <p className="text-sm text-slate-600 mt-0.5">support@koleksibaju.com</p>
                                </div>
                            </div>

                            {/*jam bukak*/}
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                                    <Clock className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-slate-900">Jam Operasional</h3>
                                    <p className="text-sm text-slate-600 mt-0.5">TIDAK ADA KATA LIBURRR</p>
                                </div>
                            </div>
                        </div>
                    </div>

                
                    <div className="mt-8 pt-6 border-t border-slate-100">
                        <p className="text-xs text-slate-500">
                            * Respon cepat melalui WhatsApp pada jam kerja.
                        </p>
                    </div>
                </div>

                {/*formulir*/}
                <div className="bg-white rounded-4xl p-6 sm:p-8 shadow-sm border border-slate-800">
                    <h2 className="text-2xl font-bold text-slate-900 mb-6">
                        Kirim Pesan
                    </h2>

                    <form className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">
                                Nama Lengkap
                            </label>
                            <input
                                type="text"
                                placeholder="Masukkan nama Anda"
                                className="w-full px-4 py-2.5 rounded-4xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm transition-all"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">
                                Email / No. WhatsApp
                            </label>
                            <input
                                type="text"
                                placeholder="cth: nama@email.com atau 0812..."
                                className="w-full px-4 py-2.5 rounded-4xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm transition-all"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">
                                Subjek Pesan
                            </label>
                            <input
                                type="text"
                                placeholder="Pertanyaan produk / Pemesanan"
                                className="w-full px-4 py-2.5 rounded-4xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm transition-all"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">
                                Pesan Anda
                            </label>
                            <textarea
                                rows={4}
                                placeholder="Tuliskan pesan atau pertanyaan Anda di sini..."
                                className="w-full px-4 py-2.5 rounded-4xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm transition-all resize-none"
                            ></textarea>
                        </div>

                        <button
                            type="button"
                            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-4xl transition-colors flex items-center justify-center gap-2"
                        >
                            <Send className="w-4 h-4" />
                            Kirim Pesan
                        </button>
                    </form>
                </div>
            </div>
        </main>
    );
}