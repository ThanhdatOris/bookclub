import { eventConfig } from "@/lib/config";
import { ArrowRight, BookOpen, CalendarDays, Landmark } from "lucide-react";
import Link from "next/link";
import HomeHeader from "@/components/HomeHeader";

export default function RootPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#101733] text-white flex flex-col">
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_8%_12%,rgba(92,107,192,0.44),transparent_26rem),radial-gradient(circle_at_92%_10%,rgba(57,73,171,0.36),transparent_24rem),radial-gradient(circle_at_14%_92%,rgba(73,86,178,0.30),transparent_24rem),radial-gradient(circle_at_88%_88%,rgba(34,59,128,0.36),transparent_24rem),linear-gradient(135deg,#101733_0%,#1A237E_48%,#202855_100%)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(180deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:48px_48px] opacity-35"
        aria-hidden="true"
      />
      <div className="absolute -top-24 -left-16 h-72 w-72 rounded-[42%] bg-[#8EA2FF]/16 blur-[90px]" />
      <div className="absolute -right-20 top-8 h-80 w-80 rounded-[46%] bg-[#5C6BC0]/20 blur-[100px]" />
      <div className="absolute -bottom-28 left-10 h-80 w-80 rounded-[44%] bg-[#3949AB]/24 blur-[100px]" />
      <div className="absolute -bottom-20 -right-12 h-72 w-72 rounded-[40%] bg-[#1A237E]/28 blur-[92px]" />
      <HomeHeader title={eventConfig.fullTitle} />

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 pb-12 pt-28 overflow-hidden">

        <div className="max-w-4xl w-full text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 border border-white/16 rounded-full mb-6 backdrop-blur-sm">
            <BookOpen className="w-4 h-4 text-[#DDE3FF]" />
            <span className="text-[#DDE3FF] text-xs font-semibold tracking-wider uppercase">
              Chào mừng đến với BookClub CTUT
            </span>
          </div>

          <h1 className="mb-6 text-[34px] font-bold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-7xl">
            <span className="block whitespace-nowrap">Lan tỏa văn hóa đọc</span>
            <span className="block whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-r from-white to-[#AEB8FF]">
              Kết nối tri thức
            </span>
          </h1>

          <p className="text-xl text-white/75 mb-10 max-w-2xl mx-auto leading-relaxed">
            Nơi hội tụ những tâm hồn yêu sách, cùng nhau chia sẻ kiến thức
            và xây dựng cộng đồng sinh viên năng động.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4">
            <Link
              href="/events/102026"
              className="group flex w-full max-w-[360px] items-center justify-between gap-3 rounded-full border border-pink-400/30 bg-gradient-to-r from-[#C2185B] to-[#3949AB] px-6 py-4 text-[15px] font-semibold text-white shadow-[0_18px_42px_rgba(194,24,91,0.35)] transition-all hover:-translate-y-1 hover:shadow-[0_22px_52px_rgba(194,24,91,0.45)] sm:w-auto sm:max-w-none sm:px-8 sm:text-base"
            >
              <CalendarDays className="h-5 w-5 shrink-0" />
              <span className="min-w-0 flex-1 whitespace-nowrap text-center">
                Họp mặt 10/2026
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/events/sinhnhat8"
              className="group flex w-full max-w-[360px] items-center justify-between gap-3 rounded-full border border-white/16 bg-[#6474E8] px-6 py-4 text-[15px] font-semibold text-white shadow-[0_18px_42px_rgba(38,52,160,0.34)] transition-all hover:-translate-y-1 hover:bg-[#7282F2] hover:shadow-[0_22px_52px_rgba(38,52,160,0.42)] sm:w-auto sm:max-w-none sm:px-8 sm:text-base"
            >
              <CalendarDays className="h-5 w-5 shrink-0" />
              <span className="min-w-0 flex-1 whitespace-nowrap text-center">
                Sinh nhật lần 8
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/gioithieusach26"
              className="group flex w-full max-w-[360px] items-center justify-between gap-3 rounded-full border border-white/14 bg-[#3E4FCE] px-6 py-4 text-[15px] font-semibold text-white shadow-[0_18px_42px_rgba(22,31,118,0.36)] transition-all hover:-translate-y-1 hover:bg-[#4C5FE0] hover:shadow-[0_22px_52px_rgba(22,31,118,0.44)] sm:w-auto sm:max-w-none sm:px-8 sm:text-base"
            >
              <Landmark className="h-5 w-5 shrink-0" />
              <span className="min-w-0 flex-1 whitespace-nowrap text-center">
                Giới thiệu sách 26
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>
            
            <a
              href="https://www.facebook.com/profile.php?id=100048446863883"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-4 bg-white/95 text-gray-800 border border-white/30 rounded-full font-medium hover:bg-white transition-all"
            >
              Tìm hiểu thêm
            </a>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-8 text-center text-white/55 text-sm">
        <p>&copy; {new Date().getFullYear()} BookClub CTUT. All rights reserved.</p>
      </footer>
    </div>
  );
}
