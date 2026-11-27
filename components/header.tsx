"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Header() {
  const pathname = usePathname();
  const [time, setTime] = useState("09:41");

  // Update jam real-time untuk Status Bar iPhone di tampilan HP
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const h = String(now.getHours()).padStart(2, "0");
      const m = String(now.getMinutes()).padStart(2, "0");
      setTime(`${h}:${m}`);
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const navMenus = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      {/* =======================================================
          1. TAMPILAN MOBILE TOP STATUS BAR (< 768px) ALA IPHONE
      ======================================================= */}
      <div className="md:hidden sticky top-0 z-50 ios-glass border-b border-black/5 px-4 pt-2 pb-2.5">
        {/* Baris Status Bar & Mini Dynamic Island */}
        <div className="flex items-center justify-between text-[12px] font-semibold text-black mb-2">
          <span>{time}</span>

          {/* Mini Dynamic Island */}
          <div className="dynamic-island text-white px-3.5 py-1 rounded-full flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
            <span className="text-[11px] font-medium tracking-wide">
              {pathname === "/"
                ? "Home"
                : pathname === "/about"
                  ? "About"
                  : pathname === "/contact"
                    ? "Contact"
                    : "Koleksi Baju"}
            </span>
            <div className="flex items-end gap-[2px] h-3">
              <span className="eq-bar" />
              <span className="eq-bar" />
              <span className="eq-bar" />
            </div>
          </div>

          {/* Ikon Sinyal & Baterai iOS */}
          <div className="flex items-center gap-1 text-[11px]">
            <span>5G</span>
            <div className="w-5 h-2.5 border border-black/70 rounded-[3px] p-[1px] flex items-center">
              <div className="w-full h-full bg-black rounded-[1px]" />
            </div>
          </div>
        </div>

        {/* Baris Logo & Tombol Koleksi Saya */}
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl overflow-hidden bg-amber-500/15 flex items-center justify-center">
              <Image
                src="/image/logo-baju.png"
                alt="Logo Baju"
                width={28}
                height={28}
                className="object-contain"
              />
            </div>
            <span className="font-bold text-sm tracking-tight text-gray-900">
              KoleksiBaju
            </span>
          </Link>

          <Link
            href="/koleksi"
            className="bg-[#007AFF] active:scale-95 text-white text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-sm transition"
          >
            koleksi saya
          </Link>
        </div>
      </div>

      {/* =======================================================
          2. TAMPILAN DESKTOP HEADER (>= 768px) + DYNAMIC ISLAND
      ======================================================= */}
      <header className="hidden md:block sticky top-0 z-50 ios-glass-dark border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Kiri: Logo / Ikon */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center overflow-hidden group-hover:scale-105 transition">
              <Image
                src="/image/logo-baju.png"
                alt="Logo Baju"
                width={32}
                height={32}
                className="object-contain"
              />
            </div>
            <span className="text-white font-bold text-base tracking-tight">
              Koleksi<span className="text-amber-400">Baju</span>
            </span>
          </Link>

          {/* Tengah: iOS DYNAMIC ISLAND (Home, About, Contact) */}
          <nav className="dynamic-island px-3 py-2 rounded-full flex items-center gap-1.5 border border-white/15">
            {/* Sensor Kamera iPhone */}
            <div className="w-3 h-3 rounded-full bg-[#161622] border border-white/10 flex items-center justify-center ml-1.5 mr-1">
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-500/70" />
            </div>

            {navMenus.map((menu) => {
              const isActive = pathname === menu.href;
              return (
                <Link
                  key={menu.href}
                  href={menu.href}
                  className={`px-5 py-1.5 rounded-full text-sm transition-all duration-300 ${isActive
                      ? "bg-white/20 text-white font-semibold shadow-sm backdrop-blur-md"
                      : "text-gray-300 hover:text-white hover:bg-white/10 font-medium"
                    }`}
                >
                  {menu.name}
                </Link>
              );
            })}

            {/* Equalizer Live Activity */}
            <div className="flex items-end gap-[2.5px] h-3.5 pl-2.5 pr-2 border-l border-white/15 ml-1">
              <span className="eq-bar" />
              <span className="eq-bar" />
              <span className="eq-bar" />
            </div>
          </nav>

          {/* Kanan: Tombol Koleksi Saya */}
          <Link
            href="/koleksi"
            className="bg-[#007AFF] hover:bg-[#0066D6] active:scale-95 text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-lg shadow-blue-500/30 transition"
          >
            koleksi saya
          </Link>
        </div>
      </header>

      {/* =======================================================
          3. TAMPILAN MOBILE BOTTOM DOCK (< 768px) ALA IPHONE
      ======================================================= */}
      <nav className="md:hidden fixed bottom-3 left-4 right-4 z-50 ios-glass rounded-[26px] shadow-[0_8px_32px_rgba(0,0,0,0.18)] border border-white/70 px-2 py-2">
        <div className="grid grid-cols-3 items-center text-center">
          {/* Menu 1: Home */}
          <Link
            href="/"
            className={`flex flex-col items-center justify-center py-1 rounded-2xl transition ${pathname === "/"
                ? "text-[#007AFF] font-bold"
                : "text-gray-500 hover:text-gray-900 font-medium"
              }`}
          >
            <svg className="w-5 h-5 mb-0.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M11.47 3.84a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.06l-8.689-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 001.061 1.06l8.69-8.69z" />
              <path d="M12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 01-.75-.75v-4.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75V21a.75.75 0 01-.75.75H5.625a1.875 1.875 0 01-1.875-1.875v-6.198a2.29 2.29 0 00.091-.086L12 5.43z" />
            </svg>
            <span className="text-[11px]">Home</span>
          </Link>

          {/* Menu 2: About */}
          <Link
            href="/about"
            className={`flex flex-col items-center justify-center py-1 rounded-2xl transition ${pathname === "/about"
                ? "text-[#007AFF] font-bold"
                : "text-gray-500 hover:text-gray-900 font-medium"
              }`}
          >
            <svg className="w-5 h-5 mb-0.5" fill="currentColor" viewBox="0 0 24 24">
              <path
                fillRule="evenodd"
                d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm8.706-1.442c1.146-.573 2.437.463 2.126 1.706l-.709 2.836.042-.02a.75.75 0 01.67 1.34l-.04.022c-1.147.573-2.438-.463-2.127-1.706l.71-2.836-.042.02a.75.75 0 11-.671-1.34l.041-.022zM12 9a.75.75 0 100-1.5.75.75 0 000 1.5z"
                clipRule="evenodd"
              />
            </svg>
            <span className="text-[11px]">About</span>
          </Link>

          {/* Menu 3: Contact */}
          <Link
            href="/contact"
            className={`flex flex-col items-center justify-center py-1 rounded-2xl transition ${pathname === "/contact"
                ? "text-[#007AFF] font-bold"
                : "text-gray-500 hover:text-gray-900 font-medium"
              }`}
          >
            <svg className="w-5 h-5 mb-0.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
            </svg>
            <span className="text-[11px]">Contact</span>
          </Link>
        </div>
      </nav>
    </>
  );
}