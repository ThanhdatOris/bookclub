"use client";

import { motion } from "framer-motion";

interface EventTitleBannerProps {
  variant?: "dark" | "light";
}

export default function EventTitleBanner({ variant = "dark" }: EventTitleBannerProps) {
  const isDark = variant === "dark";

  return (
    <div className="w-full max-w-xl mx-auto text-center px-2 select-none">
      {/* SVG Vector Typography Object - Scales smoothly on all screen widths without text wrapping */}
      <div className="w-full relative py-1">
        <svg
          viewBox="0 0 520 135"
          className="w-full h-auto overflow-visible drop-shadow-md"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="titleGradGold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={isDark ? "#ffffff" : "#1A237E"} />
              <stop offset="50%" stopColor={isDark ? "#ffd1dc" : "#C2185B"} />
              <stop offset="100%" stopColor={isDark ? "#e0e7ff" : "#3949AB"} />
            </linearGradient>
            <linearGradient id="subGradPink" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={isDark ? "#fbcfe8" : "#9d174d"} />
              <stop offset="100%" stopColor={isDark ? "#c7d2fe" : "#1e1b4b"} />
            </linearGradient>
          </defs>

          {/* Line 1: HỌP MẶT TỔNG KẾT HOẠT ĐỘNG */}
          <text
            x="260"
            y="32"
            textAnchor="middle"
            fill="url(#titleGradGold)"
            fontFamily="var(--font-playfair), Georgia, serif"
            fontSize="24"
            fontWeight="700"
            letterSpacing="0.06em"
          >
            HỌP MẶT TỔNG KẾT HOẠT ĐỘNG
          </text>

          {/* Line 2: NĂM HỌC 2025 – 2026 */}
          <text
            x="260"
            y="68"
            textAnchor="middle"
            fill="url(#titleGradGold)"
            fontFamily="var(--font-playfair), Georgia, serif"
            fontSize="30"
            fontWeight="800"
            letterSpacing="0.08em"
          >
            NĂM HỌC 2025 – 2026
          </text>

          {/* Decorative separator line without side dots */}
          <line
            x1="210"
            y1="85"
            x2="310"
            y2="85"
            stroke={isDark ? "rgba(255,255,255,0.35)" : "rgba(26,35,126,0.25)"}
            strokeWidth="1"
          />

          {/* Line 3: CHÀO ĐÓN TÂN THÀNH VIÊN */}
          <text
            x="260"
            y="108"
            textAnchor="middle"
            fill="url(#subGradPink)"
            fontFamily="var(--font-inter), system-ui, sans-serif"
            fontSize="17"
            fontWeight="600"
            letterSpacing="0.09em"
          >
            CHÀO ĐÓN TÂN THÀNH VIÊN
          </text>

          {/* Line 4: NĂM HỌC 2026 – 2027 */}
          <text
            x="260"
            y="128"
            textAnchor="middle"
            fill={isDark ? "rgba(255,255,255,0.85)" : "#374151"}
            fontFamily="var(--font-inter), system-ui, sans-serif"
            fontSize="14"
            fontWeight="500"
            letterSpacing="0.12em"
          >
            NĂM HỌC 2026 – 2027
          </text>
        </svg>
      </div>

      {/* 20/10 occasion ribbon fading transparent to both horizontal edges, no border, no rounded corners */}
      <div
        className={`mt-3 w-full py-2.5 px-4 flex flex-col items-center gap-0.5 ${
          isDark
            ? "bg-gradient-to-r from-transparent via-pink-500/20 to-transparent"
            : "bg-gradient-to-r from-transparent via-pink-200/50 to-transparent"
        }`}
      >
        <span
          className={`text-[11px] sm:text-xs font-semibold tracking-wider whitespace-nowrap ${
            isDark ? "text-pink-200" : "text-pink-900"
          }`}
        >
          Chào mừng Ngày Phụ nữ Việt Nam 20/10
        </span>
        <span
          className={`text-[10px] sm:text-[11px] tracking-wide whitespace-nowrap ${
            isDark ? "text-pink-300/80" : "text-pink-700/80"
          }`}
        >
          Kỷ niệm 96 năm Ngày thành lập Hội LHPN Việt Nam (1930 – 2026)
        </span>
      </div>
    </div>
  );
}
