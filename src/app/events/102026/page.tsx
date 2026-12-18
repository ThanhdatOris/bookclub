"use client";

import EventTitleBanner from "@/components/event102026/EventTitleBanner";
import { event102026Config, findDelegate } from "@/data/event102026";
import { motion } from "framer-motion";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Event102026HubPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchError, setSearchError] = useState<string | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      setSearchError("Vui lòng nhập tên hoặc mã viết tắt đại biểu");
      return;
    }

    const found = findDelegate(searchQuery.trim());
    if (found) {
      router.push(`/events/102026/${found.slug}`);
    } else {
      setSearchError("Không tìm thấy thông tin đại biểu. Vui lòng kiểm tra lại họ tên hoặc mã mời.");
    }
  };

  return (
    <main className="min-h-screen flex flex-col justify-between relative overflow-hidden bg-gradient-to-b from-[#0b1021] via-[#151c4a] to-[#25103a] text-white selection:bg-pink-500 selection:text-white">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-pink-600/20 rounded-full blur-3xl pointer-events-none" />

      {/* Floating stars */}
      {[...Array(14)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-white/40 pointer-events-none"
          style={{
            top: `${(i * 17) % 95}%`,
            left: `${(i * 23) % 95}%`,
          }}
          animate={{
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.4, 1],
          }}
          transition={{
            duration: 2.5 + (i % 3),
            repeat: Infinity,
            delay: i * 0.25,
          }}
        />
      ))}

      {/* Center Hero & Invitation Lookup */}
      <section className="flex-1 flex flex-col items-center justify-center px-4 py-12 sm:py-16 relative z-10 w-full">
        <div className="text-center max-w-2xl mx-auto w-full">
          {/* 4 Logos */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center items-center gap-2.5 sm:gap-5 mb-5"
          >
            <div className="relative w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center">
              <div className="absolute -inset-2 bg-blue-500/20 rounded-full blur-md" />
              <Image
                src="/logo-doan.png"
                alt="Logo Đoàn"
                width={64}
                height={64}
                className="relative object-contain drop-shadow-xl"
              />
            </div>
            <div className="relative w-12 h-12 sm:w-16 sm:h-16">
              <div className="absolute -inset-2 bg-blue-500/20 rounded-full blur-md" />
              <Image
                src="/logo-hoi.png"
                alt="Logo Hội"
                width={64}
                height={64}
                className="relative rounded-full shadow-xl object-cover ring-2 ring-white/20"
              />
            </div>
            <div className="relative w-12 h-12 sm:w-16 sm:h-16">
              <div className="absolute -inset-2 bg-indigo-500/20 rounded-full blur-md" />
              <Image
                src="/logo-ctut.png"
                alt="Logo CTUT"
                width={64}
                height={64}
                className="relative rounded-full shadow-xl object-cover ring-2 ring-white/20"
              />
            </div>
            <div className="relative w-12 h-12 sm:w-16 sm:h-16">
              <div className="absolute -inset-2 bg-pink-500/20 rounded-full blur-md" />
              <Image
                src="/logo-bookclub.png"
                alt="Logo BookClub"
                width={64}
                height={64}
                className="relative rounded-full shadow-xl object-cover ring-2 ring-white/20"
              />
            </div>
          </motion.div>

          <p className="text-blue-200/80 text-[10px] sm:text-xs tracking-[0.25em] uppercase font-semibold">
            {event102026Config.organization}
          </p>
          <p className="text-white/60 text-[9px] sm:text-[11px] tracking-wider uppercase mt-0.5 mb-4">
            {event102026Config.school}
          </p>

          {/* SCALABLE VECTOR TITLE OBJECT */}
          <EventTitleBanner variant="dark" />

          {/* Event Quick info badges */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs text-white/80">
            <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/15">
              18h00 • Thứ Hai, 19/10/2026
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/15">
              Hội trường A (HTA)
            </span>
          </div>

          {/* Quick Search form */}
          <div className="mt-8 max-w-md mx-auto w-full px-2">
            <form onSubmit={handleSearch} className="flex gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchError(null);
                }}
                placeholder="Nhập họ tên hoặc mã đại biểu (vd: nhvien, hndau...)"
                className="flex-1 px-4 sm:px-5 py-3 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-white/40 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent transition-all backdrop-blur-md"
              />
              <button
                type="submit"
                className="px-5 py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-[#3949AB] text-white text-xs sm:text-sm font-semibold shadow-lg hover:shadow-pink-500/30 transition-all shrink-0 cursor-pointer"
              >
                Mở thiệp
              </button>
            </form>

            {searchError && (
              <p className="text-pink-300 text-xs mt-2.5 text-center drop-shadow font-medium">
                {searchError}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Subtle Footer */}
      <footer className="py-4 text-center border-t border-white/10 text-white/40 text-xs font-sans relative z-10">
        <p>
          © 2026 <span className="text-white/60 font-semibold">BookClub CTUT</span> • CLB Sinh viên Yêu thích Sách
        </p>
      </footer>
    </main>
  );
}
