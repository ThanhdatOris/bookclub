"use client";

import { event102026Config } from "@/data/event102026";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Award,
  BookOpen,
  Camera,
  Film,
  Gift,
  HeartHandshake,
  Mic,
  Music,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Users: <Users className="w-4 h-4 sm:w-5 sm:h-5" />,
  Music: <Music className="w-4 h-4 sm:w-5 sm:h-5" />,
  Mic: <Mic className="w-4 h-4 sm:w-5 sm:h-5" />,
  Film: <Film className="w-4 h-4 sm:w-5 sm:h-5" />,
  Award: <Award className="w-4 h-4 sm:w-5 sm:h-5" />,
  Sparkles: <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />,
  BookOpen: <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />,
  Gift: <Gift className="w-4 h-4 sm:w-5 sm:h-5" />,
  Trophy: <Trophy className="w-4 h-4 sm:w-5 sm:h-5" />,
  Camera: <Camera className="w-4 h-4 sm:w-5 sm:h-5" />,
  HeartHandshake: <HeartHandshake className="w-4 h-4 sm:w-5 sm:h-5" />,
};

export default function AgendaTimeline102026() {
  return (
    <div className="w-full max-w-4xl mx-auto py-6 sm:py-8">
      {/* Section Header */}
      <div className="text-center mb-8 sm:mb-10">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-[#1A237E]/10 rounded-full mb-2.5 text-[11px] sm:text-xs uppercase tracking-widest font-semibold text-[#1A237E]">
          <BookOpen className="w-3.5 h-3.5" />
          Kịch bản chương trình họp mặt
        </div>
        <h3 className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-gray-900 tracking-tight">
          Nội Dung &amp; Tiến Trình Buổi Lễ
        </h3>
        <p className="text-xs sm:text-sm text-gray-500 max-w-lg mx-auto mt-1.5 whitespace-nowrap">
          18h00 – 20h25 • Thứ Hai, 19/10/2026 • Hội trường A
        </p>
        <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-[#3949AB] to-transparent mx-auto mt-3" />
      </div>

      {/* Timeline items list - Static clean cards, no dropdown */}
      <div className="relative pl-6 sm:pl-8 space-y-4 sm:space-y-5 before:absolute before:left-2.5 sm:before:left-3.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-gradient-to-b before:from-[#1A237E] before:via-[#3949AB] before:to-[#C2185B]">
        {event102026Config.agenda.map((item, idx) => {
          const isHighlight = idx === 4 || idx === 7; // Phát biểu chỉ đạo & Tri ân / Ô chữ

          return (
            <motion.div
              key={item.time}
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="relative"
            >
              {/* Timeline marker node */}
              <div
                className={`absolute -left-[29px] sm:-left-[33px] top-3.5 w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center border-2 transition-all ${
                  isHighlight
                    ? "bg-gradient-to-br from-[#C2185B] to-[#3949AB] border-pink-200 text-white shadow-sm"
                    : "bg-white border-[#3949AB] text-[#3949AB]"
                }`}
              >
                <span className="text-[10px] sm:text-[11px] font-bold">{idx + 1}</span>
              </div>

              {/* Card Container - Static display */}
              <div
                className={`rounded-2xl p-4 sm:p-5 border transition-all duration-200 ${
                  isHighlight
                    ? "bg-gradient-to-br from-indigo-50/70 via-white to-pink-50/40 border-pink-200/80 shadow-sm"
                    : "bg-white border-gray-100 shadow-sm"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2 rounded-xl shrink-0 ${
                      isHighlight
                        ? "bg-gradient-to-br from-pink-500 to-[#1A237E] text-white"
                        : "bg-indigo-50 text-[#3949AB]"
                    }`}
                  >
                    {iconMap[item.icon || "BookOpen"] || <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="font-mono text-[11px] sm:text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-gray-700">
                        {item.time}
                      </span>
                      {isHighlight && (
                        <span className="text-[9px] sm:text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-pink-100 text-pink-700">
                          Nội dung trọng tâm
                        </span>
                      )}
                    </div>

                    <h4 className="text-sm sm:text-base font-bold text-gray-900 leading-snug">
                      {item.title}
                    </h4>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
