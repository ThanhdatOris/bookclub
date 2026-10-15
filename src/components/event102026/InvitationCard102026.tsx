"use client";

import ConfettiEffect from "@/components/ConfettiEffect";
import Footer from "@/components/Footer";
import { Delegate, event102026Config } from "@/data/event102026";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Calendar,
  Check,
  ChevronDown,
  Copy,
  Heart,
  Share2,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import AgendaTimeline102026 from "./AgendaTimeline102026";
import Calendar102026 from "./Calendar102026";
import EventTitleBanner from "./EventTitleBanner";
import Venue102026 from "./Venue102026";

interface InvitationCard102026Props {
  delegate: Delegate;
}

// Helper: Split long position string into semantic lines for mobile display
function formatPositionLines(position: string): string[] {
  if (!position) return [];
  // Split on comma or semicolon
  return position
    .split(/,\s*|;\s*/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export default function InvitationCard102026({ delegate }: InvitationCard102026Props) {
  const [isOpened, setIsOpened] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const positionLines = formatPositionLines(delegate.position);

  const handleOpen = () => {
    setIsOpened(true);
    setShowConfetti(true);

    // Envelope open sound effect
    const vfx = new Audio("/audio/envelope-open.mp3");
    vfx.volume = 0.5;
    vfx.play().catch(() => {});

    setTimeout(() => setShowConfetti(false), 4500);
  };

  const handleShareLink = () => {
    const url = `${window.location.origin}/102026/${delegate.slug}`;
    navigator.clipboard.writeText(url).then(() => {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-gray-900 selection:bg-pink-100 selection:text-pink-900">
      {/* Confetti celebration burst */}
      <AnimatePresence>{showConfetti && <ConfettiEffect />}</AnimatePresence>

      <AnimatePresence mode="wait">
        {!isOpened ? (
          /* ========================================================= */
          /* CLOSED ENVELOPE STATE (Optimized Mobile Object Scaling)   */
          /* ========================================================= */
          <motion.div
            key="envelope"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen flex flex-col items-center justify-center p-3 sm:p-6 relative overflow-hidden bg-gradient-to-br from-[#0c1222] via-[#1A237E]/95 to-[#2c0b38]"
          >
            {/* Ambient background glows */}
            <div className="absolute top-1/4 -left-20 w-72 h-72 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-1/4 -right-20 w-72 h-72 bg-pink-600/20 rounded-full blur-3xl pointer-events-none" />

            {/* Back to Event Hub navigation */}
            <div className="relative z-20 mb-4 max-w-md w-full px-2 flex justify-start">
              <Link
                href="/102026"
                className="inline-flex items-center gap-1.5 text-xs text-white/70 hover:text-white bg-white/10 hover:bg-white/15 px-3 py-1.5 rounded-full transition-colors backdrop-blur-sm"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Trang thông tin sự kiện</span>
              </Link>
            </div>

            {/* Envelope Card Object */}
            <div
              className="relative cursor-pointer group max-w-md w-full z-10 px-1"
              onClick={handleOpen}
            >
              <motion.div
                whileHover={{ y: -5, boxShadow: "0 25px 50px -12px rgba(194, 24, 91, 0.3)" }}
                transition={{ type: "spring", stiffness: 280 }}
                className="bg-white/95 backdrop-blur-md border border-white/40 rounded-3xl shadow-2xl p-6 sm:p-10 text-center relative overflow-hidden"
              >
                {/* Decorative border corners */}
                <div className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-[#1A237E]/40 rounded-tl-lg" />
                <div className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-[#1A237E]/40 rounded-tr-lg" />
                <div className="absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-[#C2185B]/40 rounded-bl-lg" />
                <div className="absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-[#C2185B]/40 rounded-br-lg" />

                {/* 4 Official Logos - scaled smoothly */}
                <div className="flex justify-center items-center gap-2.5 sm:gap-4 mb-6">
                  <div className="relative w-11 h-11 sm:w-14 sm:h-14 flex items-center justify-center">
                    <Image
                      src="/logo-doan.png"
                      alt="Logo Đoàn"
                      width={56}
                      height={56}
                      className="object-contain drop-shadow"
                    />
                  </div>
                  <div className="relative w-11 h-11 sm:w-14 sm:h-14">
                    <Image
                      src="/logo-hoi.png"
                      alt="Logo Hội"
                      width={56}
                      height={56}
                      className="rounded-full shadow object-cover"
                    />
                  </div>
                  <div className="relative w-11 h-11 sm:w-14 sm:h-14">
                    <Image
                      src="/logo-ctut.png"
                      alt="Logo CTUT"
                      width={56}
                      height={56}
                      className="rounded-full shadow object-cover"
                    />
                  </div>
                  <div className="relative w-11 h-11 sm:w-14 sm:h-14">
                    <Image
                      src="/logo-bookclub.png"
                      alt="Logo BookClub"
                      width={56}
                      height={56}
                      className="rounded-full shadow object-cover"
                    />
                  </div>
                </div>

                {/* Badge */}
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-gradient-to-r from-pink-50 to-indigo-50 border border-pink-200/60 rounded-full mb-3">
                  <Sparkles className="w-3 h-3 text-[#C2185B]" />
                  <span className="text-[#1A237E] text-[10px] sm:text-[11px] font-bold tracking-[0.25em] uppercase">
                    THIỆP MỜI ĐẠI BIỂU
                  </span>
                  <Sparkles className="w-3 h-3 text-[#3949AB]" />
                </div>

                <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-[#C2185B]/40 to-transparent mx-auto mb-4" />

                <p className="text-gray-400 text-[11px] uppercase tracking-widest font-semibold mb-1.5">
                  Trân trọng kính gửi
                </p>

                {/* Recipient block: Salutation + Name scaled as one unit */}
                <div className="my-2">
                  {delegate.salutation && (
                    <p className="text-[#C2185B] text-xs sm:text-sm font-bold uppercase tracking-wider mb-0.5 whitespace-nowrap">
                      {delegate.salutation}
                    </p>
                  )}
                  <h3
                    className="text-gray-900 font-bold font-serif tracking-tight whitespace-nowrap"
                    style={{ fontSize: "clamp(1.3rem, 5.5vw, 1.95rem)" }}
                  >
                    {delegate.fullName}
                  </h3>
                </div>

                {/* Structured position lines: Each title is on its own controlled line */}
                <div className="mt-3 mb-6 space-y-1 max-w-xs mx-auto">
                  {positionLines.map((line, idx) => (
                    <p
                      key={idx}
                      className={`text-[11px] sm:text-xs leading-snug text-balance ${
                        idx === 0
                          ? "font-semibold text-gray-800"
                          : "text-gray-500"
                      }`}
                    >
                      {line}
                    </p>
                  ))}
                </div>

                {/* Open Button */}
                <motion.div
                  animate={{ scale: [1, 1.03, 1] }}
                  transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
                  className="relative inline-block"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-[#1A237E] to-[#C2185B] blur-md opacity-35 rounded-full" />
                  <div className="relative inline-flex items-center gap-2 px-7 py-3 bg-gradient-to-r from-[#1A237E] via-[#3949AB] to-[#C2185B] text-white text-xs font-bold tracking-wider uppercase rounded-full shadow-lg">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Nhấn để mở thiệp</span>
                  </div>
                </motion.div>

                {/* Event teaser date */}
                <p className="text-[10px] sm:text-[11px] text-gray-400 mt-5 font-mono">
                  18h00 • Thứ Hai, 19/10/2026 • Hội trường A
                </p>
              </motion.div>
            </div>
          </motion.div>
        ) : (
          /* ========================================================= */
          /* OPENED INVITATION PAGE                                    */
          /* ========================================================= */
          <motion.div
            key="invitation-opened"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="min-h-screen"
          >
            {/* ===================================================== */}
            {/* HERO SECTION                                          */}
            {/* ===================================================== */}
            <section className="min-h-screen flex flex-col items-center justify-center px-4 py-16 relative overflow-hidden bg-gradient-to-b from-[#0b1021] via-[#151c4a] to-[#25103a] text-white">
              {/* Radial glow background */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(194,24,91,0.18),transparent_60%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(57,73,171,0.22),transparent_50%)]" />

              {/* Navigation Back link */}
              <div className="w-full max-w-3xl mb-4 relative z-20 flex justify-between items-center">
                <Link
                  href="/102026"
                  className="inline-flex items-center gap-1.5 text-xs text-white/70 hover:text-white bg-white/10 hover:bg-white/15 px-3 py-1.5 rounded-full transition-colors backdrop-blur-sm"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Trang thông tin sự kiện</span>
                </Link>

                <button
                  onClick={handleShareLink}
                  className="inline-flex items-center gap-1 text-xs text-white/80 hover:text-white bg-white/10 px-3 py-1.5 rounded-full transition-colors"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span>Đã chép link</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3 h-3" />
                      <span>Chia sẻ</span>
                    </>
                  )}
                </button>
              </div>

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

                {/* Sub headers */}
                <p className="text-blue-200/80 text-[10px] sm:text-xs tracking-[0.25em] uppercase font-semibold">
                  {event102026Config.organization}
                </p>
                <p className="text-white/60 text-[9px] sm:text-[11px] tracking-wider uppercase mt-0.5 mb-4">
                  {event102026Config.school}
                </p>

                {/* SCALABLE VECTOR TITLE OBJECT (Zero random wrapping) */}
                <div className="my-2">
                  <EventTitleBanner variant="dark" />
                </div>

                <div className="flex items-center justify-center gap-3 my-5">
                  <div className="w-12 h-px bg-gradient-to-r from-transparent to-pink-300/40" />
                  <Sparkles className="w-3.5 h-3.5 text-pink-300" />
                  <div className="w-12 h-px bg-gradient-to-l from-transparent to-pink-300/40" />
                </div>

                {/* Delegate Personalized Box */}
                <div className="bg-white/10 backdrop-blur-md rounded-3xl p-5 sm:p-7 border border-white/15 shadow-2xl max-w-lg mx-auto w-full">
                  <p className="text-white/70 text-[11px] uppercase tracking-widest font-semibold mb-1.5">
                    Trân trọng kính mời
                  </p>

                  {delegate.salutation && (
                    <span className="inline-block text-pink-300 text-xs sm:text-sm font-bold uppercase tracking-wider mb-0.5 whitespace-nowrap">
                      {delegate.salutation}
                    </span>
                  )}

                  <h3
                    className="text-white font-bold font-serif mb-2 tracking-tight whitespace-nowrap"
                    style={{ fontSize: "clamp(1.4rem, 6vw, 2.25rem)" }}
                  >
                    {delegate.fullName}
                  </h3>

                  {/* Clean semantic position lines */}
                  <div className="text-blue-100/85 text-xs sm:text-sm max-w-md mx-auto space-y-1 mt-2">
                    {positionLines.map((line, idx) => (
                      <p
                        key={idx}
                        className={`leading-snug text-balance ${
                          idx === 0 ? "font-semibold text-white" : "text-blue-200/80 text-[11px] sm:text-xs"
                        }`}
                      >
                        {line}
                      </p>
                    ))}
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-center gap-2 text-xs text-white/60 font-mono">
                    <span>18h00 • Thứ Hai, 19/10/2026</span>
                    <span>&bull;</span>
                    <span>Hội trường A (HTA)</span>
                  </div>
                </div>

                {/* Scroll indicator */}
                <div className="mt-8 flex flex-col items-center gap-1.5 text-white/50 text-[11px]">
                  <span>Cuộn xuống xem chi tiết chương trình</span>
                  <motion.div
                    animate={{ y: [0, 6, 0] }}
                    transition={{ repeat: Infinity, duration: 1.8 }}
                  >
                    <ChevronDown className="w-4 h-4 text-pink-300" />
                  </motion.div>
                </div>
              </div>
            </section>

            {/* ===================================================== */}
            {/* EVENT DETAILS (CALENDAR + VENUE)                     */}
            {/* ===================================================== */}
            <section className="py-14 sm:py-20 px-4 bg-white relative">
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

            {/* ===================================================== */}
            {/* QUOTE BANNER                                         */}
            {/* ===================================================== */}
            <section className="py-12 sm:py-16 px-4 bg-gradient-to-r from-indigo-900 via-[#1A237E] to-[#C2185B] text-white text-center relative overflow-hidden">
              <div className="max-w-2xl mx-auto relative z-10 space-y-2.5">
                <Heart className="w-6 h-6 text-pink-300 mx-auto fill-current/30" />
                <blockquote className="text-lg sm:text-2xl font-serif italic font-light leading-relaxed text-balance">
                  &ldquo;Sách là ngọn đèn soi sáng tri thức – Phụ nữ là đóa hoa rạng rỡ của yêu thương, trí tuệ và cống hiến.&rdquo;
                </blockquote>
                <p className="text-[11px] uppercase tracking-widest text-pink-200 pt-1 font-medium">
                  {event102026Config.organization} &bull; 10/2026
                </p>
              </div>
            </section>

            {/* ===================================================== */}
            {/* AGENDA / SCRIPT TIMELINE (FROM KICH_BAN_hopmat.doc)  */}
            {/* ===================================================== */}
            <section className="py-14 sm:py-20 px-3 sm:px-6 bg-slate-50 border-t border-gray-100">
              <AgendaTimeline102026 />
            </section>

            {/* ===================================================== */}
            {/* SPECIAL 20/10 WOMEN'S DAY CELEBRATION CARD           */}
            {/* ===================================================== */}
            <section className="py-14 px-4 bg-white border-t border-gray-100">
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
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
