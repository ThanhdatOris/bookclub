"use client";

import { eventConfig } from "@/lib/config";
import { AnimatePresence, motion, useInView } from "framer-motion";
import {
    Calendar,
    ChevronDown,
    Mail,
    MapPin,
    Sparkles,
    Volume2,
    VolumeX
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import ConfettiEffect from "./ConfettiEffect";
import Footer from "./Footer";
import RSVPForm from "./RSVPForm";
import YearTimeline from "./YearTimeline";

interface InvitationCardProps {
  guestName: string;
  guestPosition?: string | null;
  studentId?: string | null; // Fallback display when position is null
  slug: string;
  isConfirmed: boolean;
}

// Scroll animation wrapper
function ScrollReveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

// Fade audio helper functions
function fadeAudio(audio: HTMLAudioElement, targetVolume: number, duration: number = 1000): Promise<void> {
  return new Promise((resolve) => {
    const startVolume = audio.volume;
    const volumeDiff = targetVolume - startVolume;
    const steps = 20;
    const stepTime = duration / steps;
    let currentStep = 0;

    const fade = setInterval(() => {
      currentStep++;
      const newVolume = startVolume + (volumeDiff * (currentStep / steps));
      audio.volume = Math.max(0, Math.min(1, newVolume));
      
      if (currentStep >= steps) {
        clearInterval(fade);
        audio.volume = targetVolume;
        resolve();
      }
    }, stepTime);
  });
}

// Audio control component - auto-start after opening with fade effects
function AudioControl({ shouldPlay }: { shouldPlay: boolean }) {
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const maxVolume = 0.4;

  useEffect(() => {
    // Create audio element
    audioRef.current = new Audio("/audio/background-music.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0;
    
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  // Auto-play with fade in when shouldPlay becomes true
  useEffect(() => {
    if (shouldPlay && audioRef.current && !isPlaying) {
      audioRef.current.play().then(() => {
        fadeAudio(audioRef.current!, maxVolume, 2000);
        setIsPlaying(true);
        setIsMuted(false);
      }).catch(() => {});
    }
  }, [shouldPlay, isPlaying]);

  const toggleAudio = async () => {
    if (!audioRef.current) return;

    if (isMuted) {
      // Fade in
      audioRef.current.play().catch(() => {});
      await fadeAudio(audioRef.current, maxVolume, 800);
      setIsMuted(false);
      setIsPlaying(true);
    } else {
      // Fade out (pause)
      await fadeAudio(audioRef.current, 0, 800);
      audioRef.current.pause();
      setIsMuted(true);
      setIsPlaying(false);
    }
  };

  return (
    <button
      onClick={toggleAudio}
      className="fixed bottom-6 right-6 z-50 w-12 h-12 bg-white shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors border border-gray-100 rounded-full"
      aria-label={isMuted ? "Bật nhạc" : "Tắt nhạc"}
    >
      {isMuted ? (
        <VolumeX className="w-5 h-5 text-gray-400" />
      ) : (
        <Volume2 className="w-5 h-5 text-[#3949AB]" />
      )}
    </button>
  );
}

export default function InvitationCard({
  guestName,
  guestPosition,
  studentId,
  slug,
  isConfirmed,
}: InvitationCardProps) {
  const [isOpened, setIsOpened] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [playAudio, setPlayAudio] = useState(false);

  const handleOpen = () => {
    setIsOpened(true);
    setShowConfetti(true);
    
    // Play envelope open VFX
    const vfx = new Audio("/audio/envelope-open.mp3");
    vfx.volume = 0.5;
    vfx.play().catch(() => {});
    
    // Start background music after a short delay
    setTimeout(() => setPlayAudio(true), 1500);
    setTimeout(() => setShowConfetti(false), 4000);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Confetti */}
      <AnimatePresence>{showConfetti && <ConfettiEffect />}</AnimatePresence>

      <AnimatePresence mode="wait">
        {!isOpened ? (
          // Envelope (closed state)
          <motion.div
            key="envelope"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-b from-[#3949AB]/5 via-white to-white"
          >
            <div 
              className="relative cursor-pointer group max-w-md w-full"
              onClick={handleOpen}
            >
              <div className="bg-white border-2 border-[#3949AB]/20 shadow-2xl p-10 text-center relative overflow-hidden hover:border-[#3949AB]/40 transition-colors">
                {/* Corner decorations */}
                <div className="absolute top-4 left-4 w-10 h-10 border-l-2 border-t-2 border-[#3949AB]/30" />
                <div className="absolute top-4 right-4 w-10 h-10 border-r-2 border-t-2 border-[#3949AB]/30" />
                <div className="absolute bottom-4 left-4 w-10 h-10 border-l-2 border-b-2 border-[#3949AB]/30" />
                <div className="absolute bottom-4 right-4 w-10 h-10 border-r-2 border-b-2 border-[#3949AB]/30" />

                {/* Logos */}
                <div className="flex justify-center gap-4 mb-6">
                  <Image
                    src="/logo-ctut.png"
                    alt="CTUT Logo"
                    width={60}
                    height={60}
                    className="rounded-full shadow-md"
                  />
                  <Image
                    src="/logo-bookclub.png"
                    alt="BookClub Logo"
                    width={60}
                    height={60}
                    className="rounded-full shadow-md"
                  />
                </div>

                <p className="text-[#3949AB] text-xs tracking-[0.3em] uppercase mb-3 font-medium">
                  Thiệp Mời
                </p>

                <div className="w-16 h-0.5 bg-[#3949AB]/30 mx-auto mb-6" />

                <p className="text-gray-500 text-sm mb-2">Kính gửi</p>
                <h3 className="text-2xl md:text-3xl text-gray-800 font-light mb-2" style={{ fontFamily: "serif" }}>
                  {guestName}
                </h3>
                {(guestPosition || studentId) && (
                  <p className="text-gray-400 text-sm mb-6">
                    {guestPosition || `MSSV: ${studentId}`}
                  </p>
                )}

                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#3949AB] text-white text-sm tracking-wider uppercase"
                >
                  <Sparkles className="w-4 h-4" />
                  Nhấn để mở thiệp
                </motion.div>
              </div>
            </div>
          </motion.div>
        ) : (
          // Landing page style invitation
          <motion.div
            key="invitation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen"
          >
            {/* Audio Control */}
            <AudioControl shouldPlay={playAudio} />

            {/* Hero Section */}
            <section className="min-h-screen flex flex-col items-center justify-center px-6 py-16 relative overflow-hidden">
              {/* Rich background layers */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#3949AB]/8 via-[#5C6BC0]/3 to-white" />
              
              {/* Decorative pattern overlay */}
              <div 
                className="absolute inset-0 opacity-[0.03]"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%233949AB' stroke-width='1'%3E%3Cpath d='M0 0l40 40M40 0l40 40M0 40l40 40M40 40l40 40' stroke-opacity='.3'/%3E%3C/g%3E%3C/svg%3E")`,
                }}
              />
              
              {/* Floating decorative circles */}
              <motion.div
                animate={{ y: [-20, 20, -20], rotate: [0, 180, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute top-20 left-[10%] w-32 h-32 border border-[#3949AB]/10 rounded-full"
              />
              <motion.div
                animate={{ y: [20, -20, 20], rotate: [360, 180, 0] }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute top-40 right-[15%] w-20 h-20 border border-[#3949AB]/10 rounded-full"
              />
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-40 left-[20%] w-16 h-16 bg-[#3949AB]/5 rounded-full blur-sm"
              />
              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-60 right-[10%] w-24 h-24 bg-[#5C6BC0]/5 rounded-full blur-sm"
              />
              
              {/* Corner decorations */}
              <div className="absolute top-8 left-8 w-24 h-24 border-l-2 border-t-2 border-[#3949AB]/20" />
              <div className="absolute top-8 right-8 w-24 h-24 border-r-2 border-t-2 border-[#3949AB]/20" />
              <div className="absolute bottom-8 left-8 w-24 h-24 border-l-2 border-b-2 border-[#3949AB]/20" />
              <div className="absolute bottom-8 right-8 w-24 h-24 border-r-2 border-b-2 border-[#3949AB]/20" />
              
              {/* Radial glow behind content */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-[#3949AB]/5 via-transparent to-transparent rounded-full blur-3xl" />
              
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center max-w-2xl relative z-10"
              >
                {/* Logos */}
                <div className="flex justify-center gap-6 mb-8">
                  <Image
                    src="/logo-ctut.png"
                    alt="CTUT Logo"
                    width={80}
                    height={80}
                    className="rounded-full shadow-lg"
                  />
                  <Image
                    src="/logo-bookclub.png"
                    alt="BookClub Logo"
                    width={80}
                    height={80}
                    className="rounded-full shadow-lg"
                  />
                </div>

                <p className="text-[#3949AB] text-xs tracking-[0.3em] uppercase mb-2 font-medium">
                  {eventConfig.fullTitle}
                </p>

                <h1 className="text-4xl md:text-5xl text-gray-800 font-light mb-6" style={{ fontFamily: "serif" }}>
                  {eventConfig.title}
                </h1>

                <div className="w-24 h-0.5 bg-[#3949AB] mx-auto mb-8" />

                <p className="text-[#3949AB] text-xs tracking-[0.2em] uppercase mb-3">
                  Trân trọng kính mời
                </p>

                <h2 className="text-3xl md:text-4xl text-gray-800 font-light mb-2" style={{ fontFamily: "serif" }}>
                  {guestName}
                </h2>
                {(guestPosition || studentId) && (
                  <p className="text-gray-500">
                    {guestPosition || `MSSV: ${studentId}`}
                  </p>
                )}
              </motion.div>

              {/* Scroll indicator */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="absolute bottom-8"
              >
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="text-[#3949AB]/50"
                >
                  <ChevronDown className="w-8 h-8" />
                </motion.div>
              </motion.div>
            </section>

            {/* Event Details Section */}
            <section className="py-20 px-6 bg-white">
              <div className="max-w-2xl mx-auto">
                <ScrollReveal>
                  <div className="text-center mb-12">
                    <p className="text-[#3949AB] text-xs tracking-[0.3em] uppercase mb-4 font-medium">
                      Chi tiết sự kiện
                    </p>
                    <div className="w-16 h-0.5 bg-[#3949AB]/30 mx-auto" />
                  </div>
                </ScrollReveal>

                <div className="space-y-8">
                  <ScrollReveal delay={0.1}>
                    <div className="flex items-start gap-6 p-6 bg-gray-50 border-l-4 border-[#3949AB]">
                      <Calendar className="w-6 h-6 text-[#3949AB] flex-shrink-0 mt-1" />
                      <div>
                        <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">Thời gian</p>
                        <p className="text-gray-800 text-lg">{eventConfig.time} — {eventConfig.date}</p>
                      </div>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal delay={0.2}>
                    <div className="flex items-start gap-6 p-6 bg-gray-50 border-l-4 border-[#3949AB]">
                      <MapPin className="w-6 h-6 text-[#3949AB] flex-shrink-0 mt-1" />
                      <div>
                        <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">Địa điểm</p>
                        <p className="text-gray-800 text-lg">{eventConfig.location}</p>
                      </div>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal delay={0.3}>
                    <div className="flex items-start gap-6 p-6 bg-gray-50 border-l-4 border-[#3949AB]">
                      <Mail className="w-6 h-6 text-[#3949AB] flex-shrink-0 mt-1" />
                      <div>
                        <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">Liên hệ</p>
                        <p className="text-gray-800 text-lg">{eventConfig.contactEmail}</p>
                      </div>
                    </div>
                  </ScrollReveal>
                </div>
              </div>
            </section>

            {/* Quote Section */}
            <section className="py-20 px-6 bg-[#3949AB]/5">
              <ScrollReveal>
                <div className="max-w-2xl mx-auto text-center">
                  <p className="text-3xl md:text-4xl text-[#3949AB]/80 italic font-light" style={{ fontFamily: "serif" }}>
                    &ldquo;{eventConfig.slogan}&rdquo;
                  </p>
                </div>
              </ScrollReveal>
            </section>

            {/* 8 Years Timeline Section */}
            <section className="py-20 px-6 bg-white">
              <div className="max-w-5xl mx-auto">
                <ScrollReveal>
                  <div className="text-center mb-16">
                    <p className="text-[#3949AB] text-xs tracking-[0.3em] uppercase mb-4 font-medium">
                      Hành trình 8 năm
                    </p>
                    <h3 className="text-3xl md:text-4xl text-gray-800 font-light" style={{ fontFamily: "serif" }}>
                      Kể từ ngày thành lập
                    </h3>
                    <div className="w-16 h-0.5 bg-[#3949AB]/30 mx-auto mt-4" />
                  </div>
                </ScrollReveal>
              </div>
            </section>

            {/* Year Timeline - Each year with unique layout */}
            <YearTimeline />

            {/* RSVP Section */}
            <section className="py-20 px-6 bg-gray-50">
              <div className="max-w-lg mx-auto">
                <ScrollReveal>
                  <div className="text-center mb-8">
                    <p className="text-[#3949AB] text-xs tracking-[0.3em] uppercase mb-4 font-medium">
                      Phản hồi
                    </p>
                    <h3 className="text-2xl md:text-3xl text-gray-800 font-light" style={{ fontFamily: "serif" }}>
                      Xác nhận tham dự
                    </h3>
                    <div className="w-16 h-0.5 bg-[#3949AB]/30 mx-auto mt-4" />
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={0.2}>
                  <div className="bg-white p-8 shadow-lg">
                    <RSVPForm slug={slug} isConfirmed={isConfirmed} />
                  </div>
                </ScrollReveal>
              </div>
            </section>

            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
