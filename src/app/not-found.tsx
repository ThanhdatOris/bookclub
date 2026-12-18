"use client";

import { eventConfig } from "@/lib/config";
import { motion } from "framer-motion";
import { ArrowLeft, Home, SearchX } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#3949AB]/5 via-transparent to-[#5C6BC0]/5" />
      
      {/* Animated Floating Shapes */}
      <motion.div
        animate={{ y: [-20, 20, -20], rotate: [0, 10, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[15%] left-[10%] w-32 h-32 bg-[#3949AB]/5 rounded-full blur-2xl"
      />
      <motion.div
        animate={{ y: [20, -20, 20], rotate: [0, -10, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[20%] right-[10%] w-40 h-40 bg-[#5C6BC0]/5 rounded-full blur-3xl"
      />

      <div className="relative z-10 text-center max-w-lg mx-auto">
        {/* Logo Animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-8"
        >
          <div className="relative">
             <div className="absolute -inset-4 bg-[#3949AB]/10 rounded-full blur-lg" />
             <Image
                src="/logo-bookclub.png"
                alt="BookClub Logo"
                width={80}
                height={80}
                className="relative rounded-full shadow-md"
             />
          </div>
        </motion.div>

        {/* 404 Number */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative mb-6"
        >
          <h1 className="text-[120px] leading-none font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#3949AB] to-[#5C6BC0] opacity-20 select-none">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
             <SearchX className="w-16 h-16 text-[#3949AB]" />
          </div>
        </motion.div>

        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-2xl md:text-3xl text-gray-800 font-light mb-4" style={{ fontFamily: "serif" }}>
            Trang không tìm thấy
          </h2>
          <p className="text-gray-500 mb-10 text-lg">
            Có vẻ như trang bạn đang tìm kiếm không tồn tại hoặc đã được chuyển đi nơi khác.
          </p>
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="/"
            className="flex items-center justify-center gap-2 px-8 py-3.5 bg-[#3949AB] text-white rounded-full hover:bg-[#283593] transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 group"
          >
            <Home className="w-4 h-4" />
            <span className="font-medium">Về trang chủ</span>
          </Link>
          
          <Link
            href="/events/sinhnhat8"
            className="flex items-center justify-center gap-2 px-8 py-3.5 bg-white text-[#3949AB] border border-[#3949AB]/30 rounded-full hover:bg-[#3949AB]/5 transition-all group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Quay lại sự kiện</span>
          </Link>
        </motion.div>
      </div>
      
      {/* Footer Copyright */}
      <div className="absolute bottom-6 left-0 right-0 text-center">
        <p className="text-gray-300 text-xs">
          &copy; {new Date().getFullYear()} {eventConfig.fullTitle}
        </p>
      </div>
    </div>
  );
}
