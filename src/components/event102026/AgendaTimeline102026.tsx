"use client";

import { AgendaItem, event102026Config } from "@/data/event102026";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  BookOpen,
  Camera,
  ChevronDown,
  Film,
  Gift,
  HeartHandshake,
  Mic,
  Music,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import { useState } from "react";

const iconMap: Record<string, React.ReactNode> = {
  Users: <Users className="w-5 h-5" />,
  Music: <Music className="w-5 h-5" />,
  Mic: <Mic className="w-5 h-5" />,
  Film: <Film className="w-5 h-5" />,
  Award: <Award className="w-5 h-5" />,
  Sparkles: <Sparkles className="w-5 h-5" />,
  BookOpen: <BookOpen className="w-5 h-5" />,
  Gift: <Gift className="w-5 h-5" />,
  Trophy: <Trophy className="w-5 h-5" />,
  Camera: <Camera className="w-5 h-5" />,
  HeartHandshake: <HeartHandshake className="w-5 h-5" />,
};

export default function AgendaTimeline102026() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleExpand = (idx: number) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-8">
      {/* Section Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#1A237E]/10 rounded-full mb-3 text-xs uppercase tracking-widest font-semibold text-[#1A237E]">
          <BookOpen className="w-3.5 h-3.5" />
          Kịch bản chương trình họp mặt
        </div>
        <h3 className="text-2xl md:text-3xl font-serif font-light text-gray-900 tracking-tight">
          Nội Dung &amp; Tiến Trình Buổi Lễ
        </h3>
        <p className="text-xs md:text-sm text-gray-500 max-w-lg mx-auto mt-2">
          Thời gian: 18h00 – 20h25, Thứ Hai ngày 19/10/2026 tại Hội trường A
        </p>
        <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-[#3949AB] to-transparent mx-auto mt-4" />
      </div>

      {/* Timeline items list */}
      <div className="relative pl-6 md:pl-8 space-y-6 before:absolute before:left-2.5 md:before:left-3.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-gradient-to-b before:from-[#1A237E] before:via-[#3949AB] before:to-[#C2185B]">
        {event102026Config.agenda.map((item, idx) => {
          const isExpanded = expandedIndex === idx;
          const isHighlight = idx === 4 || idx === 7; // Phát biểu chỉ đạo & Tri ân / Ô chữ

          return (
            <motion.div
              key={item.time}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="relative group"
            >
              {/* Timeline marker node */}
              <div
                className={`absolute -left-[29px] md:-left-[33px] top-4 w-7 h-7 rounded-full flex items-center justify-center border-2 transition-all ${
                  isHighlight
                    ? "bg-gradient-to-br from-[#C2185B] to-[#3949AB] border-pink-200 text-white shadow-md shadow-pink-500/20"
                    : isExpanded
                    ? "bg-[#1A237E] border-white text-white shadow-md"
                    : "bg-white border-[#3949AB] text-[#3949AB] group-hover:scale-110"
                }`}
              >
                <span className="text-[11px] font-bold">{idx + 1}</span>
              </div>

              {/* Card Container */}
              <div
                onClick={() => toggleExpand(idx)}
                className={`cursor-pointer rounded-2xl p-4 md:p-5 transition-all duration-300 border ${
                  isHighlight
                    ? "bg-gradient-to-br from-indigo-50/70 via-white to-pink-50/50 border-pink-200/80 shadow-md hover:shadow-lg"
                    : "bg-white hover:bg-slate-50/80 border-gray-100 shadow-sm hover:shadow"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2 rounded-xl shrink-0 ${
                        isHighlight
                          ? "bg-gradient-to-br from-pink-500 to-[#1A237E] text-white"
                          : "bg-indigo-50 text-[#3949AB]"
                      }`}
                    >
                      {iconMap[item.icon || "BookOpen"] || <BookOpen className="w-5 h-5" />}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-gray-700">
                          {item.time}
                        </span>
                        {isHighlight && (
                          <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-pink-100 text-pink-700">
                            Nội dung trọng tâm
                          </span>
                        )}
                      </div>
                      <h4 className="text-base md:text-lg font-semibold text-gray-900 mt-1">
                        {item.title}
                      </h4>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-gray-400 self-end sm:self-center">
                    <span className="hidden md:inline">Chi tiết</span>
                    <ChevronDown
                      className={`w-4 h-4 text-gray-500 transition-transform duration-300 ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </div>

                <p className="text-xs md:text-sm text-gray-600 mt-2.5 leading-relaxed">
                  {item.description}
                </p>

                {/* Expandable detailed content */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden mt-3 pt-3 border-t border-gray-100 space-y-2"
                    >
                      <div className="p-3 bg-slate-50/90 rounded-xl text-xs md:text-sm text-gray-700 leading-relaxed border border-slate-100">
                        <p className="font-semibold text-indigo-950 mb-1">Diễn biến theo kịch bản:</p>
                        <p>{item.detail}</p>
                      </div>

                      {item.speaker && (
                        <div className="flex items-center gap-1.5 text-xs text-[#3949AB] font-medium px-1">
                          <span className="text-gray-400 font-normal">Chủ trì / Trình bày:</span>
                          <span className="font-semibold">{item.speaker}</span>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
