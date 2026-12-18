"use client";

import Footer from "@/components/Footer";
import WishesMarquee from "@/components/sinhnhat8/WishesMarquee";
import { eventConfig } from "@/lib/config";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, ChevronDown, ChevronUp, ExternalLink, Loader2, Mail, MapPin, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

// Check if in development mode
const isDev = process.env.NODE_ENV === "development";

export default function HomePage() {
  const [studentId, setStudentId] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [showLocation, setShowLocation] = useState(false);
  const router = useRouter();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentId.trim() || studentId.trim().length < 3) {
      setSearchError("Vui lòng nhập ít nhất 3 ký tự");
      return;
    }

    setIsSearching(true);
    setSearchError(null);

    try {
      const response = await fetch(`/api/sinhnhat8/search?studentId=${encodeURIComponent(studentId.trim())}`);
      const data = await response.json();

      if (!response.ok) {
        setSearchError(data.error || "Không tìm thấy");
        return;
      }

      // Redirect to guest's invitation page
      router.push(`/events/sinhnhat8/${data.guest.slug}`);
    } catch {
      setSearchError("Có lỗi xảy ra, vui lòng thử lại");
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 py-12 relative overflow-hidden bg-[#3a3370]">
        {/* Rich background - dark gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#4a5099] via-[#3a3370] to-[#2d2557]" />
        
        {/* Decorative pattern overlay */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23fff' stroke-width='1'%3E%3Ccircle cx='30' cy='30' r='20' stroke-opacity='.2'/%3E%3Ccircle cx='30' cy='30' r='10' stroke-opacity='.15'/%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        
        {/* Floating decorative elements */}
        <motion.div
          animate={{ y: [-25, 25, -25], x: [-8, 8, -8] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-16 left-[8%] w-40 h-40 border-2 border-white/10 rounded-full"
        />
        <motion.div
          animate={{ y: [20, -20, 20], rotate: [0, 360] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-32 right-[10%] w-28 h-28 border border-white/15 rounded-full"
        />
        <motion.div
          animate={{ y: [-15, 15, -15], scale: [1, 1.1, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-32 left-[15%] w-24 h-24 bg-[#3949AB]/20 rounded-full blur-md"
        />
        <motion.div
          animate={{ y: [15, -15, 15] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-48 right-[8%] w-32 h-32 bg-[#5C6BC0]/15 rounded-full blur-md"
        />

         {/* Animated 4-pointed stars */}
        <motion.div
          animate={{ rotate: [0, 360], scale: [1, 1.2, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-24 left-[25%]"
        >
          <svg className="w-6 h-6 text-white/20 fill-current" viewBox="0 0 24 24">
            <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
          </svg>
        </motion.div>
        <motion.div
          animate={{ rotate: [360, 0], scale: [1, 1.3, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-36 right-[22%]"
        >
          <svg className="w-8 h-8 text-white/15 fill-current" viewBox="0 0 24 24">
            <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
          </svg>
        </motion.div>
        <motion.div
          animate={{ rotate: [0, -360] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-[5%]"
        >
          <svg className="w-4 h-4 text-white/25 fill-current" viewBox="0 0 24 24">
            <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
          </svg>
        </motion.div>
        
        {/* Radial glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-radial from-[#3949AB]/20 via-transparent to-transparent rounded-full blur-3xl" />
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center max-w-md w-full relative z-10"
        >
          {/* Decorative line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="w-32 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent mx-auto mb-8"
          />

          {/* Logos */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex justify-center items-center gap-3 md:gap-6 mb-10"
          >
            <div className="relative w-[60px] h-[60px] md:w-[100px] md:h-[100px] flex items-center justify-center">
              <div className="absolute -inset-2 bg-white/10 rounded-full blur-lg" />
              <Image
                src="/logo-doan.png"
                alt="Logo Đoàn"
                width={100}
                height={100}
                className="relative object-contain drop-shadow-lg"
              />
            </div>
            <div className="relative w-[60px] h-[60px] md:w-[100px] md:h-[100px]">
              <div className="absolute -inset-2 bg-white/10 rounded-full blur-lg" />
              <Image
                src="/logo-hoi.png"
                alt="Logo Hội"
                width={100}
                height={100}
                className="relative rounded-full shadow-lg w-full h-full object-cover"
              />
            </div>
            <div className="relative w-[60px] h-[60px] md:w-[100px] md:h-[100px]">
              <div className="absolute -inset-2 bg-white/10 rounded-full blur-lg" />
              <Image
                src="/logo-ctut.png"
                alt="CTUT Logo"
                width={100}
                height={100}
                className="relative rounded-full shadow-lg w-full h-full object-cover"
              />
            </div>
            <div className="relative w-[60px] h-[60px] md:w-[100px] md:h-[100px]">
              <div className="absolute -inset-2 bg-white/10 rounded-full blur-lg" />
              <Image
                src="/logo-bookclub.png"
                alt="BookClub Logo"
                width={100}
                height={100}
                className="relative rounded-full shadow-lg w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Title */}
          <div className="flex items-center justify-center gap-4 mb-4">
             <div className="w-10 h-px bg-gradient-to-r from-transparent to-white/40" />
             <p className="text-white/80 text-xs tracking-[0.3em] uppercase font-medium">
               Trân trọng kính mời
             </p>
             <div className="w-10 h-px bg-gradient-to-l from-transparent to-white/40" />
           </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mb-6 flex justify-center relative"
          >
            {/* Glow for text image */}
            <div className="absolute -inset-4 bg-white/5 blur-xl rounded-full" />
            <Image
              src="/events/sinhnhat8/text.png"
              alt={eventConfig.title}
              width={400}
              height={100}
              className="relative max-w-full h-auto drop-shadow-lg"
              priority
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-lg md:text-xl text-white/90 mb-2"
          >
            {eventConfig.fullTitle}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-[#8C9EFF] italic text-base mb-10"
            style={{ fontFamily: "serif" }}
          >
            &ldquo;{eventConfig.slogan}&rdquo;
          </motion.p>

          {/* Decorative line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="w-32 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent mx-auto mb-8"
          />

          {/* Event Info - Compact with collapsible location */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="space-y-3 mb-10"
          >
            {/* Date & Time */}
            <div className="flex items-center justify-center gap-3 text-white/90">
              <Calendar className="w-4 h-4 text-[#8C9EFF] flex-shrink-0" />
              <span className="text-base">
                {eventConfig.time} — {eventConfig.date}
              </span>
            </div>

            {/* Location - Collapsible */}
            <div>
              <button
                onClick={() => setShowLocation(!showLocation)}
                className="flex items-center justify-center gap-3 text-white/90 mx-auto hover:text-[#8C9EFF] transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#8C9EFF] flex-shrink-0" />
                <span className="text-base">Xem địa điểm</span>
                {showLocation ? (
                  <ChevronUp className="w-4 h-4 text-[#8C9EFF]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#8C9EFF]" />
                )}
              </button>
              
              <AnimatePresence>
                {showLocation && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="text-white/80 text-sm mt-2 px-4 py-3 bg-white/10 border-l-2 border-[#8C9EFF] rounded-r">
                      {eventConfig.location}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Email */}
            <div className="flex items-center justify-center gap-3 text-white/60">
              <Mail className="w-4 h-4 text-[#8C9EFF] flex-shrink-0" />
              <span className="text-sm">{eventConfig.contactEmail}</span>
            </div>
          </motion.div>

          {/* Search & Avatar - Same width aligned */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="space-y-3 w-full"
          >
            <p className="text-white/50 text-xs mb-3">
              Thành viên CLB tìm thiệp bằng MSSV
            </p>
            
            {/* Search Form - Full width */}
            <form onSubmit={handleSearch} className="flex gap-2 w-full">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <input
                  type="text"
                  value={studentId}
                  onChange={(e) => {
                    setStudentId(e.target.value);
                    setSearchError(null);
                  }}
                  placeholder="Nhập MSSV..."
                  className="w-full pl-10 pr-4 py-3 bg-white/10 border-2 border-white/10 focus:border-[#8C9EFF] text-white placeholder-white/30 outline-none transition-colors rounded"
                />
              </div>
              <button
                type="submit"
                disabled={isSearching}
                className="px-5 py-3 bg-[#3949AB] text-white hover:bg-[#283593] transition-colors disabled:opacity-50 flex-shrink-0 rounded shadow-lg border border-white/10"
              >
                {isSearching ? <Loader2 className="w-5 h-5 animate-spin" /> : "Tìm"}
              </button>
            </form>
            
            {searchError && (
              <p className="text-red-400 text-xs shadow-black drop-shadow-md">{searchError}</p>
            )}

            {/* Avatar Link - Same width as form */}
            <a
              href="https://khunghinh.net/p/kyniem8nambookclub"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 border-2 border-white/20 text-white/80 hover:border-[#8C9EFF] hover:text-[#8C9EFF] hover:bg-white/5 transition-all rounded"
            >
              <ExternalLink className="w-4 h-4" />
              <span className="text-sm">Tạo khung avatar chào mừng</span>
            </a>
          </motion.div>


          {/* Dev Buttons - Only show in development */}
          {isDev && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3 }}
              className="mt-8 space-y-3"
            >
              <p className="text-white/30 text-xs">[DEV MODE]</p>
              <div className="flex gap-3">
                <Link
                  href="/events/sinhnhat8/mytiendethuong"
                  className="flex-1 py-3 bg-[#3949AB] text-white hover:bg-[#283593] transition-colors text-center text-sm rounded"
                >
                  Thiệp mẫu
                </Link>
                <a
                  href={`mailto:${eventConfig.contactEmail}`}
                  className="flex-1 py-3 border-2 border-white/20 text-white/80 hover:border-[#8C9EFF] transition-all text-center text-sm rounded"
                >
                  Liên hệ
                </a>
              </div>
            </motion.div>
          )}
        </motion.div>
      </section>

      {/* Wishes Section */}
      <section className="py-12 bg-[#3a3370] border-t border-white/5 relative">
         <WishesMarquee />
      </section>

      <Footer />
    </div>
  );
}
