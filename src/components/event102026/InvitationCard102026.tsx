"use client";

import ConfettiEffect from "@/components/ConfettiEffect";
import Footer from "@/components/Footer";
import { Delegate, event102026Config } from "@/data/event102026";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Heart,
  MapPin,
  Share2,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import AgendaTimeline102026 from "./AgendaTimeline102026";
import Calendar102026 from "./Calendar102026";
import Venue102026 from "./Venue102026";

interface InvitationCard102026Props {
  delegate: Delegate;
}

// Fade audio helper function
function fadeAudio(audio: HTMLAudioElement, targetVolume: number, duration: number = 1000): Promise<void> {
  return new Promise((resolve) => {
    const startVolume = audio.volume;
    const volumeDiff = targetVolume - startVolume;
    const steps = 20;
    const stepTime = duration / steps;
    let currentStep = 0;

    const fade = setInterval(() => {
      currentStep++;
      const newVolume = startVolume + volumeDiff * (currentStep / steps);
      audio.volume = Math.max(0, Math.min(1, newVolume));

      if (currentStep >= steps) {
        clearInterval(fade);
        audio.volume = targetVolume;
        resolve();
      }
    }, stepTime);
  });
}

function AudioControl({ shouldPlay }: { shouldPlay: boolean }) {
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFading, setIsFading] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hasAutoPlayedRef = useRef(false);
  const maxVolume = 0.35;

  useEffect(() => {
    const audio = new Audio("/audio/mix_1m52s (audio-joiner.com).mp3");
    audio.loop = true;
    audio.volume = 0;
    audioRef.current = audio;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (shouldPlay && audioRef.current && !hasAutoPlayedRef.current) {
      hasAutoPlayedRef.current = true;
      const audio = audioRef.current;
      audio
        .play()
        .then(() => {
          setIsFading(true);
          fadeAudio(audio, maxVolume, 1500).then(() => {
            setIsPlaying(true);
            setIsMuted(false);
            setIsFading(false);
          });
        })
        .catch(() => {
          hasAutoPlayedRef.current = false;
        });
    }
  }, [shouldPlay]);

  const toggleAudio = async () => {
    if (!audioRef.current || isFading) return;
    const audio = audioRef.current;
    setIsFading(true);

    if (isMuted || !isPlaying) {
      try {
        await audio.play();
        await fadeAudio(audio, maxVolume, 800);
        setIsMuted(false);
        setIsPlaying(true);
      } catch {}
    } else {
      await fadeAudio(audio, 0, 800);
      audio.pause();
      setIsMuted(true);
      setIsPlaying(false);
    }
    setIsFading(false);
  };

  return (
    <button
      onClick={toggleAudio}
      disabled={isFading}
      className={`fixed bottom-6 right-6 z-50 w-12 h-12 bg-white/95 backdrop-blur-md shadow-2xl flex items-center justify-center hover:bg-white hover:scale-105 active:scale-95 transition-all border border-indigo-100 rounded-full ${
        isFading ? "opacity-50" : ""
      }`}
      aria-label={isMuted ? "Bật âm nhạc" : "Tắt âm nhạc"}
      title={isMuted ? "Bật âm nhạc" : "Tắt âm nhạc"}
    >
      {isMuted ? (
        <VolumeX className="w-5 h-5 text-gray-400" />
      ) : (
        <Volume2 className="w-5 h-5 text-[#C2185B]" />
      )}
    </button>
  );
}

export default function InvitationCard102026({ delegate }: InvitationCard102026Props) {
  const [isOpened, setIsOpened] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [playAudio, setPlayAudio] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleOpen = () => {
    setIsOpened(true);
    setShowConfetti(true);

    // Envelope open sound effect
    const vfx = new Audio("/audio/envelope-open.mp3");
    vfx.volume = 0.5;
    vfx.play().catch(() => {});

    // Start background music
    setTimeout(() => setPlayAudio(true), 1200);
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
          /* CLOSED ENVELOPE STATE                                     */
          /* ========================================================= */
          <motion.div
            key="envelope"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen flex flex-col items-center justify-center p-4 md:p-6 relative overflow-hidden bg-gradient-to-br from-[#0c1222] via-[#1A237E]/95 to-[#2c0b38]"
          >
            {/* Ambient background glows */}
            <div className="absolute top-1/4 -left-20 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-pink-600/20 rounded-full blur-3xl pointer-events-none" />

            {/* Floating stars */}
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1.5 h-1.5 rounded-full bg-white/40 pointer-events-none"
                style={{
                  top: `${(i * 19) % 95}%`,
                  left: `${(i * 23) % 95}%`,
                }}
                animate={{
                  opacity: [0.2, 0.8, 0.2],
                  scale: [1, 1.4, 1],
                }}
                transition={{
                  duration: 2.5 + (i % 3),
                  repeat: Infinity,
                  delay: i * 0.3,
                }}
              />
            ))}

            {/* Envelope Card */}
            <div
              className="relative cursor-pointer group max-w-lg w-full z-10"
              onClick={handleOpen}
            >
              <motion.div
                whileHover={{ y: -6, boxShadow: "0 30px 60px -15px rgba(194, 24, 91, 0.3)" }}
                transition={{ type: "spring", stiffness: 280 }}
                className="bg-white/95 backdrop-blur-md border border-white/30 rounded-3xl shadow-2xl p-8 md:p-12 text-center relative overflow-hidden"
              >
                {/* Decorative border corners */}
                <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-[#1A237E]/40 rounded-tl-lg" />
                <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-[#1A237E]/40 rounded-tr-lg" />
                <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-[#C2185B]/40 rounded-bl-lg" />
                <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-[#C2185B]/40 rounded-br-lg" />

                {/* 4 Official Logos */}
                <div className="flex justify-center items-center gap-3 md:gap-5 mb-8">
                  <div className="relative w-12 h-12 md:w-16 md:h-16 flex items-center justify-center">
                    <Image
                      src="/logo-doan.png"
                      alt="Logo Đoàn"
                      width={64}
                      height={64}
                      className="object-contain drop-shadow"
                    />
                  </div>
                  <div className="relative w-12 h-12 md:w-16 md:h-16">
                    <Image
                      src="/logo-hoi.png"
                      alt="Logo Hội"
                      width={64}
                      height={64}
                      className="rounded-full shadow object-cover"
                    />
                  </div>
                  <div className="relative w-12 h-12 md:w-16 md:h-16">
                    <Image
                      src="/logo-ctut.png"
                      alt="Logo CTUT"
                      width={64}
                      height={64}
                      className="rounded-full shadow object-cover"
                    />
                  </div>
                  <div className="relative w-12 h-12 md:w-16 md:h-16">
                    <Image
                      src="/logo-bookclub.png"
                      alt="Logo BookClub"
                      width={64}
                      height={64}
                      className="rounded-full shadow object-cover"
                    />
                  </div>
                </div>

                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gradient-to-r from-pink-50 to-indigo-50 border border-pink-200/60 rounded-full mb-4">
                  <Sparkles className="w-3.5 h-3.5 text-[#C2185B]" />
                  <span className="text-[#1A237E] text-[11px] font-bold tracking-[0.25em] uppercase">
                    THIỆP MỜI ĐẠI BIỂU
                  </span>
                  <Sparkles className="w-3.5 h-3.5 text-[#3949AB]" />
                </div>

                <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-[#C2185B]/40 to-transparent mx-auto mb-5" />

                <p className="text-gray-500 text-xs uppercase tracking-widest font-semibold mb-2">
                  Trân trọng kính gửi
                </p>

                {delegate.salutation && (
                  <p className="text-[#C2185B] text-sm font-bold uppercase tracking-wider mb-1">
                    {delegate.salutation}
                  </p>
                )}

                <h3
                  className="text-2xl md:text-3xl text-gray-900 font-bold mb-3 font-serif tracking-tight"
                >
                  {delegate.fullName}
                </h3>

                <p className="text-gray-600 text-xs md:text-sm leading-relaxed max-w-sm mx-auto mb-8 line-clamp-3">
                  {delegate.position}
                </p>

                {/* Open Button */}
                <motion.div
                  animate={{ scale: [1, 1.04, 1] }}
                  transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
                  className="relative inline-block"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-[#1A237E] to-[#C2185B] blur-lg opacity-40 rounded-full" />
                  <div className="relative inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-[#1A237E] via-[#3949AB] to-[#C2185B] text-white text-xs md:text-sm font-bold tracking-wider uppercase rounded-full shadow-xl">
                    <Sparkles className="w-4 h-4" />
                    <span>Nhấn để mở thiệp</span>
                  </div>
                </motion.div>

                {/* Event date teaser */}
                <p className="text-[11px] text-gray-400 mt-6 font-mono">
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
            {/* Audio Controller */}
            <AudioControl shouldPlay={playAudio} />

            {/* ===================================================== */}
            {/* HERO SECTION                                          */}
            {/* ===================================================== */}
            <section className="min-h-screen flex flex-col items-center justify-center px-4 md:px-6 py-20 relative overflow-hidden bg-gradient-to-b from-[#0b1021] via-[#151c4a] to-[#25103a] text-white">
              {/* Radial glow background */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(194,24,91,0.18),transparent_60%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(57,73,171,0.22),transparent_50%)]" />

              {/* Floating stars & lights */}
              {[...Array(16)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 md:w-1.5 md:h-1.5 rounded-full bg-white/50 pointer-events-none"
                  style={{
                    top: `${(i * 17) % 100}%`,
                    left: `${(i * 29) % 100}%`,
                  }}
                  animate={{
                    opacity: [0.2, 0.9, 0.2],
                    scale: [1, 1.5, 1],
                  }}
                  transition={{
                    duration: 3 + (i % 3),
                    repeat: Infinity,
                    delay: i * 0.2,
                  }}
                />
              ))}

              <div className="text-center max-w-3xl relative z-10 w-full">
                {/* 4 Logos */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  className="flex justify-center items-center gap-3 md:gap-6 mb-8"
                >
                  <div className="relative w-14 h-14 md:w-20 md:h-20 flex items-center justify-center">
                    <div className="absolute -inset-2 bg-blue-500/20 rounded-full blur-lg" />
                    <Image
                      src="/logo-doan.png"
                      alt="Logo Đoàn"
                      width={80}
                      height={80}
                      className="relative object-contain drop-shadow-xl"
                    />
                  </div>
                  <div className="relative w-14 h-14 md:w-20 md:h-20">
                    <div className="absolute -inset-2 bg-blue-500/20 rounded-full blur-lg" />
                    <Image
                      src="/logo-hoi.png"
                      alt="Logo Hội"
                      width={80}
                      height={80}
                      className="relative rounded-full shadow-xl object-cover ring-2 ring-white/20"
                    />
                  </div>
                  <div className="relative w-14 h-14 md:w-20 md:h-20">
                    <div className="absolute -inset-2 bg-indigo-500/20 rounded-full blur-lg" />
                    <Image
                      src="/logo-ctut.png"
                      alt="Logo CTUT"
                      width={80}
                      height={80}
                      className="relative rounded-full shadow-xl object-cover ring-2 ring-white/20"
                    />
                  </div>
                  <div className="relative w-14 h-14 md:w-20 md:h-20">
                    <div className="absolute -inset-2 bg-pink-500/20 rounded-full blur-lg" />
                    <Image
                      src="/logo-bookclub.png"
                      alt="Logo BookClub"
                      width={80}
                      height={80}
                      className="relative rounded-full shadow-xl object-cover ring-2 ring-white/20"
                    />
                  </div>
                </motion.div>

                {/* Sub headers */}
                <p className="text-blue-200/80 text-[11px] md:text-xs tracking-[0.25em] uppercase font-semibold">
                  {event102026Config.organization}
                </p>
                <p className="text-white/60 text-[10px] md:text-xs tracking-wider uppercase mt-1">
                  {event102026Config.school}
                </p>

                {/* Main Titles */}
                <div className="my-6 space-y-2">
                  <div className="inline-block px-4 py-1 rounded-full bg-gradient-to-r from-pink-500/20 to-indigo-500/20 border border-pink-400/30 text-pink-200 text-xs font-semibold tracking-wider uppercase">
                    CHƯƠNG TRÌNH HỌP MẶT TRỌNG THỂ
                  </div>

                  <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold font-serif tracking-tight leading-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-pink-100 to-indigo-200">
                    TỔNG KẾT HOẠT ĐỘNG NĂM HỌC 2025–2026
                  </h1>

                  <h2 className="text-xl sm:text-2xl md:text-3xl font-light font-serif text-pink-200 tracking-wide">
                    CHÀO ĐÓN TÂN THÀNH VIÊN NĂM HỌC 2026–2027
                  </h2>

                  {/* 20/10 Banner */}
                  <div className="pt-2">
                    <span className="inline-block text-xs md:text-sm font-medium text-pink-300 bg-pink-950/60 border border-pink-500/30 px-4 py-1.5 rounded-full">
                      Chào mừng Ngày Phụ nữ Việt Nam 20/10 &bull; Kỷ niệm 96 năm Hội LHPN Việt Nam (1930 – 2026)
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-3 my-6">
                  <div className="w-16 h-px bg-gradient-to-r from-transparent to-pink-300/40" />
                  <Sparkles className="w-4 h-4 text-pink-300" />
                  <div className="w-16 h-px bg-gradient-to-l from-transparent to-pink-300/40" />
                </div>

                {/* Delegate Personalized Section */}
                <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 md:p-8 border border-white/15 shadow-2xl max-w-xl mx-auto">
                  <p className="text-white/70 text-xs uppercase tracking-widest font-semibold mb-2">
                    Trân trọng kính mời
                  </p>

                  {delegate.salutation && (
                    <span className="inline-block text-pink-300 text-sm md:text-base font-bold uppercase tracking-wider mb-1">
                      {delegate.salutation}
                    </span>
                  )}

                  <h3 className="text-2xl sm:text-3xl md:text-4xl text-white font-bold font-serif mb-2">
                    {delegate.fullName}
                  </h3>

                  <p className="text-blue-100/80 text-xs md:text-sm leading-relaxed max-w-md mx-auto">
                    {delegate.position}
                  </p>

                  {/* Share / Copy link for this delegate */}
                  <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-center gap-3">
                    <button
                      onClick={handleShareLink}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-xs text-white font-medium transition-colors"
                    >
                      {copiedLink ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Đã sao chép liên kết</span>
                        </>
                      ) : (
                        <>
                          <Share2 className="w-3.5 h-3.5" />
                          <span>Chia sẻ thiệp mời này</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Scroll indicator */}
                <div className="mt-12 flex flex-col items-center gap-2 text-white/50 text-xs">
                  <span>Cuộn xuống xem chi tiết chương trình</span>
                  <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ repeat: Infinity, duration: 1.8 }}
                  >
                    <ChevronDown className="w-5 h-5 text-pink-300" />
                  </motion.div>
                </div>
              </div>
            </section>

            {/* ===================================================== */}
            {/* EVENT DETAILS (CALENDAR + VENUE)                     */}
            {/* ===================================================== */}
            <section className="py-16 md:py-24 px-4 md:px-6 bg-white relative">
              <div className="max-w-5xl mx-auto">
                <div className="text-center mb-12">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#3949AB] bg-indigo-50 px-3.5 py-1.5 rounded-full">
                    Thời Gian &amp; Địa Điểm Tổ Chức
                  </span>
                  <h3 className="text-2xl md:text-3xl font-serif font-light text-gray-900 mt-3">
                    Thông Tin Buổi Họp Mặt
                  </h3>
                  <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-[#3949AB] to-transparent mx-auto mt-4" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                  <Calendar102026 />
                  <Venue102026 />
                </div>
              </div>
            </section>

            {/* ===================================================== */}
            {/* QUOTE BANNER                                         */}
            {/* ===================================================== */}
            <section className="py-16 px-6 bg-gradient-to-r from-indigo-900 via-[#1A237E] to-[#C2185B] text-white text-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_50%_50%,#fff,transparent_70%)]" />
              <div className="max-w-3xl mx-auto relative z-10 space-y-3">
                <Heart className="w-8 h-8 text-pink-300 mx-auto fill-current/30" />
                <blockquote className="text-xl md:text-3xl font-serif italic font-light leading-relaxed">
                  &ldquo;Sách là ngọn đèn soi sáng tri thức – Phụ nữ là đóa hoa rạng rỡ của yêu thương, trí tuệ và cống hiến.&rdquo;
                </blockquote>
                <p className="text-xs uppercase tracking-widest text-pink-200 pt-2 font-medium">
                  {event102026Config.organization} &bull; 10/2026
                </p>
              </div>
            </section>

            {/* ===================================================== */}
            {/* AGENDA / SCRIPT TIMELINE (FROM KICH_BAN_hopmat.doc)  */}
            {/* ===================================================== */}
            <section className="py-16 md:py-24 px-4 md:px-6 bg-slate-50 border-t border-gray-100">
              <AgendaTimeline102026 />
            </section>

            {/* ===================================================== */}
            {/* SPECIAL 20/10 WOMEN'S DAY CELEBRATION CARD           */}
            {/* ===================================================== */}
            <section className="py-16 px-4 md:px-6 bg-white border-t border-gray-100">
              <div className="max-w-4xl mx-auto bg-gradient-to-br from-pink-50/80 via-white to-purple-50/60 rounded-3xl p-8 md:p-12 border border-pink-200/70 shadow-xl relative overflow-hidden">
                <div className="absolute -top-12 -right-12 w-48 h-48 bg-pink-300/20 rounded-full blur-2xl pointer-events-none" />
                <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                  <div className="w-24 h-24 md:w-32 md:h-32 shrink-0 rounded-full bg-gradient-to-tr from-pink-500 to-rose-400 text-white flex flex-col items-center justify-center shadow-xl shadow-pink-500/20">
                    <span className="text-2xl md:text-3xl font-extrabold font-serif">20/10</span>
                    <span className="text-[10px] md:text-xs tracking-wider uppercase font-medium">Việt Nam</span>
                  </div>

                  <div className="space-y-3 text-center md:text-left">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-100 text-pink-800 text-xs font-bold">
                      <Sparkles className="w-3.5 h-3.5" />
                      Kỷ niệm 96 năm Ngày thành lập Hội LHPN Việt Nam (1930 – 2026)
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold font-serif text-gray-900">
                      Tôn Vinh Giá Trị Phụ Nữ Việt Nam
                    </h3>
                    <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                      Chương trình Họp mặt là dịp để CLB Sinh viên Yêu thích Sách trân trọng tôn vinh những giá trị tốt đẹp, ghi nhận những đóng góp to lớn của quý Thầy Cô giáo nữ, quý chị và toàn thể các bạn nữ sinh viên; đồng thời gửi đến phái đẹp những đóa hoa tươi thắm, lời chúc tốt đẹp nhất và tình cảm tri ân chân thành!
                    </p>
                  </div>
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
