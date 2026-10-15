"use client";

import Footer from "@/components/Footer";
import AgendaTimeline102026 from "@/components/event102026/AgendaTimeline102026";
import Calendar102026 from "@/components/event102026/Calendar102026";
import EventTitleBanner from "@/components/event102026/EventTitleBanner";
import Venue102026 from "@/components/event102026/Venue102026";
import { Delegate, delegates102026, event102026Config, findDelegate } from "@/data/event102026";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronRight,
  Heart,
  Mail,
  MapPin,
  Search,
  Sparkles,
  UserCheck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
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
      router.push(`/102026/${found.slug}`);
    } else {
      setSearchError("Không tìm thấy đại biểu với từ khóa này. Vui lòng chọn bên dưới.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-gray-900 selection:bg-pink-100 selection:text-pink-900">
      {/* ========================================================= */}
      {/* HERO SECTION                                              */}
      {/* ========================================================= */}
      <section className="min-h-[85vh] sm:min-h-screen flex flex-col items-center justify-center px-4 py-16 relative overflow-hidden bg-gradient-to-b from-[#0b1021] via-[#151c4a] to-[#25103a] text-white">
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

        <div className="text-center max-w-2xl relative z-10 w-full">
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
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchError(null);
                  }}
                  placeholder="Nhập tên đại biểu hoặc mã (nhvien, hndau, 1...)"
                  className="w-full pl-10 pr-3.5 py-3 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-white/40 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent transition-all backdrop-blur-md"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-[#3949AB] text-white text-xs sm:text-sm font-semibold shadow-lg hover:shadow-pink-500/30 transition-all shrink-0"
              >
                Mở thiệp
              </button>
            </form>

            {searchError && (
              <p className="text-pink-300 text-xs mt-2 text-center drop-shadow">
                {searchError}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* DELEGATE INVITATION SELECTOR HUB                         */}
      {/* ========================================================= */}
      <section className="py-14 sm:py-20 px-4 bg-white relative">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C2185B] bg-pink-50 px-3.5 py-1.5 rounded-full border border-pink-100">
              Tra Cứu Thiệp Mời
            </span>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-gray-900 mt-2.5">
              Danh Sách Đại Biểu Mời Tham Dự
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto mt-2 text-balance">
              Nhấn vào tên đại biểu để mở thiệp mời trang trọng riêng biệt
            </p>
            <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-[#C2185B] to-transparent mx-auto mt-3" />
          </div>

          {/* Grid of 5 Delegates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {delegates102026.map((d, idx) => (
              <Link
                key={d.id}
                href={`/102026/${d.slug}`}
                className="group relative rounded-2xl p-5 border border-gray-100 bg-white hover:bg-gradient-to-br hover:from-indigo-50/60 hover:to-pink-50/40 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#C2185B] bg-pink-50 group-hover:bg-pink-100/80 px-2.5 py-0.5 rounded-full transition-colors">
                      {d.salutation}
                    </span>
                    <span className="text-[11px] font-mono text-gray-400">
                      /102026/{d.slug}
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-gray-900 font-serif mt-2 group-hover:text-[#1A237E] transition-colors">
                    {d.fullName}
                  </h4>

                  <p className="text-xs text-gray-600 mt-1.5 line-clamp-2 leading-relaxed">
                    {d.position}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-[#1A237E] group-hover:text-[#C2185B] transition-colors">
                  <span>Mở thiệp mời cá nhân</span>
                  <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* EVENT DETAILS (CALENDAR + VENUE)                         */}
      {/* ========================================================= */}
      <section className="py-14 sm:py-20 px-4 bg-slate-50 border-t border-gray-100 relative">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#3949AB] bg-indigo-50 px-3.5 py-1.5 rounded-full">
              Thời Gian &amp; Địa Điểm Tổ Chức
            </span>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-serif font-light text-gray-900 mt-2.5">
              Thông Tin Buổi Họp Mặt
            </h3>
            <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-[#3949AB] to-transparent mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-start">
            <Calendar102026 />
            <Venue102026 />
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* AGENDA / SCRIPT TIMELINE (FROM KICH_BAN_hopmat.doc)      */}
      {/* ========================================================= */}
      <section className="py-14 sm:py-20 px-3 sm:px-6 bg-white border-t border-gray-100">
        <AgendaTimeline102026 />
      </section>

      {/* ========================================================= */}
      {/* SPECIAL 20/10 WOMEN'S DAY CELEBRATION CARD               */}
      {/* ========================================================= */}
      <section className="py-14 px-4 bg-slate-50 border-t border-gray-100">
        <div className="max-w-3xl mx-auto bg-gradient-to-br from-pink-50/90 via-white to-purple-50/70 rounded-3xl p-6 sm:p-10 border border-pink-200/70 shadow-lg text-center sm:text-left flex flex-col sm:flex-row items-center gap-6">
          <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-full bg-gradient-to-tr from-pink-500 to-rose-400 text-white flex flex-col items-center justify-center shadow-lg shadow-pink-500/20">
            <span className="text-xl sm:text-2xl font-extrabold font-serif">20/10</span>
            <span className="text-[9px] sm:text-[10px] tracking-wider uppercase font-medium">Việt Nam</span>
          </div>

          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-pink-100 text-pink-800 text-[11px] font-bold">
              <Sparkles className="w-3 h-3" />
              Kỷ niệm 96 năm Ngày thành lập Hội LHPN Việt Nam (1930 – 2026)
            </div>
            <h3 className="text-xl sm:text-2xl font-bold font-serif text-gray-900">
              Tôn Vinh Giá Trị Phụ Nữ Việt Nam
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed text-balance">
              Chương trình Họp mặt là dịp để CLB Sinh viên Yêu thích Sách trân trọng tôn vinh những giá trị tốt đẹp, ghi nhận những đóng góp to lớn của quý Thầy Cô giáo nữ, quý chị và toàn thể các bạn nữ sinh viên; gửi đến phái đẹp những lời chúc tốt đẹp nhất và tình cảm tri ân chân thành!
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
