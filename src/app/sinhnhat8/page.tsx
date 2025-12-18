"use client";

import Footer from "@/components/Footer";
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
      router.push(`/sinhnhat8/${data.guest.slug}`);
    } catch {
      setSearchError("Có lỗi xảy ra, vui lòng thử lại");
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 py-12 relative overflow-hidden">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#3949AB]/8 via-[#5C6BC0]/3 to-white" />
        
        {/* Decorative pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%233949AB' stroke-width='1'%3E%3Cpath d='M30 0v60M0 30h60M0 0l60 60M60 0L0 60' stroke-opacity='.5'/%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        
        {/* Floating decorative circles */}
        <motion.div
          animate={{ y: [-15, 15, -15], x: [-5, 5, -5] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-[5%] w-24 h-24 border border-[#3949AB]/10 rounded-full"
        />
        <motion.div
          animate={{ y: [10, -10, 10], rotate: [0, 180, 360] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-32 right-[8%] w-16 h-16 border border-[#3949AB]/15 rounded-full"
        />
        <motion.div
          animate={{ y: [-8, 8, -8] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-32 left-[10%] w-12 h-12 bg-[#3949AB]/5 rounded-full blur-sm"
        />
        <motion.div
          animate={{ y: [12, -12, 12] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-40 right-[12%] w-20 h-20 bg-[#5C6BC0]/5 rounded-full blur-sm"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-[3%] w-8 h-8 bg-[#3949AB]/10 rounded-full"
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.1, 0.15, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/3 right-[5%] w-6 h-6 bg-[#3949AB]/10 rounded-full"
        />

        {/* Radial glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-radial from-[#3949AB]/5 via-transparent to-transparent rounded-full blur-3xl" />
        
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
            className="w-32 h-px bg-gradient-to-r from-transparent via-[#3949AB]/50 to-transparent mx-auto mb-8"
          />

          {/* Logos */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex justify-center items-center gap-6 mb-10"
          >
            <div className="relative">
              <div className="absolute -inset-2 bg-[#3949AB]/10 rounded-full blur-lg" />
              <Image
                src="/logo-ctut.png"
                alt="CTUT Logo"
                width={100}
                height={100}
                className="relative rounded-full shadow-lg"
              />
            </div>
            <div className="relative">
              <div className="absolute -inset-2 bg-[#3949AB]/10 rounded-full blur-lg" />
              <Image
                src="/logo-bookclub.png"
                alt="BookClub Logo"
                width={100}
                height={100}
                className="relative rounded-full shadow-lg"
              />
            </div>
          </motion.div>

          {/* Title */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-[#3949AB] text-sm tracking-[0.3em] uppercase mb-4 font-medium"
          >
            Trân trọng kính mời
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-4xl md:text-5xl font-light mb-4 tracking-wide text-gray-800"
            style={{ fontFamily: "serif" }}
          >
            {eventConfig.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-lg md:text-xl text-gray-500 mb-2"
          >
            {eventConfig.fullTitle}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-[#3949AB]/70 italic text-base mb-10"
            style={{ fontFamily: "serif" }}
          >
            &ldquo;{eventConfig.slogan}&rdquo;
          </motion.p>

          {/* Decorative line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="w-32 h-px bg-gradient-to-r from-transparent via-[#3949AB]/50 to-transparent mx-auto mb-8"
          />

          {/* Event Info - Compact with collapsible location */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="space-y-3 mb-10"
          >
            {/* Date & Time */}
            <div className="flex items-center justify-center gap-3 text-gray-600">
              <Calendar className="w-4 h-4 text-[#3949AB] flex-shrink-0" />
              <span className="text-base">
                {eventConfig.time} — {eventConfig.date}
              </span>
            </div>

            {/* Location - Collapsible */}
            <div>
              <button
                onClick={() => setShowLocation(!showLocation)}
                className="flex items-center justify-center gap-3 text-gray-600 mx-auto hover:text-[#3949AB] transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#3949AB] flex-shrink-0" />
                <span className="text-base">Xem địa điểm</span>
                {showLocation ? (
                  <ChevronUp className="w-4 h-4 text-[#3949AB]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#3949AB]" />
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
                    <p className="text-gray-500 text-sm mt-2 px-4 py-3 bg-gray-50 border-l-2 border-[#3949AB]/30">
                      {eventConfig.location}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Email */}
            <div className="flex items-center justify-center gap-3 text-gray-500">
              <Mail className="w-4 h-4 text-[#3949AB]/70 flex-shrink-0" />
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
            <p className="text-gray-400 text-xs mb-3">
              Thành viên CLB tìm thiệp bằng MSSV
            </p>
            
            {/* Search Form - Full width */}
            <form onSubmit={handleSearch} className="flex gap-2 w-full">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={studentId}
                  onChange={(e) => {
                    setStudentId(e.target.value);
                    setSearchError(null);
                  }}
                  placeholder="Nhập MSSV..."
                  className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 focus:border-[#3949AB] outline-none transition-colors"
                />
              </div>
              <button
                type="submit"
                disabled={isSearching}
                className="px-5 py-3 bg-[#3949AB] text-white hover:bg-[#283593] transition-colors disabled:opacity-50 flex-shrink-0"
              >
                {isSearching ? <Loader2 className="w-5 h-5 animate-spin" /> : "Tìm"}
              </button>
            </form>
            
            {searchError && (
              <p className="text-red-500 text-xs">{searchError}</p>
            )}

            {/* Avatar Link - Same width as form */}
            <a
              href="https://khunghinh.net"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 border-2 border-[#3949AB]/30 text-[#3949AB] hover:border-[#3949AB] hover:bg-[#3949AB]/5 transition-all"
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
              <p className="text-gray-300 text-xs">[DEV MODE]</p>
              <div className="flex gap-3">
                <Link
                  href="/sinhnhat8/mytiendethuong"
                  className="flex-1 py-3 bg-[#3949AB] text-white hover:bg-[#283593] transition-colors text-center text-sm"
                >
                  Thiệp mẫu
                </Link>
                <a
                  href={`mailto:${eventConfig.contactEmail}`}
                  className="flex-1 py-3 border-2 border-[#3949AB]/30 text-[#3949AB] hover:border-[#3949AB] transition-all text-center text-sm"
                >
                  Liên hệ
                </a>
              </div>
            </motion.div>
          )}
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
