"use client";

import { motion } from "framer-motion";
import { Calendar as CalendarIcon, Clock } from "lucide-react";

export default function Calendar102026() {
  const eventDay = 19;
  const month = 10;
  const year = 2026;
  const dayNames = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

  // Days in October: 31
  // October 1, 2026 is a Thursday
  // In Monday-based indexing: Mon=0, Tue=1, Wed=2, Thu=3, Fri=4, Sat=5, Sun=6
  // Thu = index 3 -> 3 empty cells before 1st
  const firstDayOffset = 3;
  const totalDays = 31;

  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDayOffset; i++) {
    cells.push(null);
  }
  for (let i = 1; i <= totalDays; i++) {
    cells.push(i);
  }

  return (
    <motion.div
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="relative w-full max-w-sm mx-auto"
    >
      {/* Outer shadow card */}
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-indigo-100/80">
        {/* Calendar header - Crimson & Royal Blue gradient */}
        <div className="bg-gradient-to-r from-[#1A237E] via-[#3949AB] to-[#C2185B] px-6 py-5 text-center relative overflow-hidden text-white">
          <div className="absolute inset-0 opacity-15">
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-white rounded-full blur-sm" />
            <div className="absolute -bottom-8 -left-6 w-24 h-24 bg-pink-300 rounded-full blur-sm" />
          </div>

          <div className="relative z-10 flex items-center justify-between">
            <span className="text-xs uppercase tracking-widest font-semibold px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm">
              Năm {year}
            </span>
            <div className="flex items-center gap-1.5 text-xs font-medium text-pink-100 bg-white/15 px-2.5 py-1 rounded-full">
              <Clock className="w-3.5 h-3.5" />
              <span>18:00</span>
            </div>
          </div>

          <p className="mt-2 text-2xl font-bold tracking-wide font-serif relative z-10 whitespace-nowrap">
            Tháng 10 / 2026
          </p>
          <p className="text-xs text-white/80 mt-0.5 tracking-wider relative z-10 whitespace-nowrap">
            Thứ Hai, ngày 19 tháng 10 năm 2026
          </p>
        </div>

        {/* Day names */}
        <div className="grid grid-cols-7 gap-0 bg-slate-50 border-b border-gray-100 text-[11px] font-bold text-gray-500 py-2.5 text-center">
          {dayNames.map((d, idx) => (
            <div
              key={d}
              className={idx === 6 ? "text-rose-500 font-semibold" : idx === 0 ? "text-[#3949AB] font-semibold" : ""}
            >
              {d}
            </div>
          ))}
        </div>

        {/* Days grid */}
        <div className="p-3 grid grid-cols-7 gap-1 text-center text-xs">
          {cells.map((day, idx) => {
            if (day === null) {
              return <div key={`empty-${idx}`} className="h-8 md:h-9" />;
            }

            const isEventDay = day === eventDay;
            const is20Oct = day === 20;

            return (
              <div
                key={`day-${day}`}
                className={`h-8 md:h-9 flex items-center justify-center rounded-xl relative transition-all ${
                  isEventDay
                    ? "bg-gradient-to-br from-[#3949AB] to-[#C2185B] text-white font-bold shadow-lg shadow-indigo-500/30 ring-2 ring-indigo-300"
                    : is20Oct
                    ? "bg-pink-50 text-pink-700 font-semibold border border-pink-200"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <span>{day}</span>
                {isEventDay && (
                  <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-pink-500"></span>
                  </span>
                )}
                {is20Oct && (
                  <span className="absolute -bottom-0.5 text-[8px] text-pink-600 font-bold">
                    20/10
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Calendar footer note */}
        <div className="px-4 py-3 bg-gradient-to-r from-indigo-50/70 via-pink-50/50 to-slate-50 border-t border-indigo-50 text-[12px] flex items-center justify-between text-gray-700">
          <div className="flex items-center gap-2">
            <CalendarIcon className="w-4 h-4 text-[#3949AB]" />
            <span className="font-semibold text-gray-800">18:00 - 20:25</span>
          </div>
          <span className="text-[11px] font-medium text-[#C2185B] bg-pink-100/80 px-2 py-0.5 rounded-md">
            Họp mặt CLB Sách
          </span>
        </div>
      </div>
    </motion.div>
  );
}
