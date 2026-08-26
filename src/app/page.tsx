import { eventConfig } from "@/lib/config";
import { ArrowRight, BookOpen, Landmark } from "lucide-react";
import Link from "next/link";
import HomeHeader from "@/components/HomeHeader";

export default function RootPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <HomeHeader title={eventConfig.fullTitle} />

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-[-10%] right-[-5%] w-[40vw] h-[40vw] bg-[#3949AB]/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[40vw] h-[40vw] bg-[#5C6BC0]/5 rounded-full blur-[100px]" />

        <div className="max-w-4xl w-full text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#3949AB]/5 rounded-full mb-6">
            <BookOpen className="w-4 h-4 text-[#3949AB]" />
            <span className="text-[#3949AB] text-xs font-semibold tracking-wider uppercase">
              Chào mừng đến với BookClub CTUT
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 tracking-tight">
            Lan tỏa văn hóa đọc <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3949AB] to-[#5C6BC0]">
              kết nối tri thức
            </span>
          </h1>

          <p className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto leading-relaxed">
            Nơi hội tụ những tâm hồn yêu sách, cùng nhau chia sẻ kiến thức
            và xây dựng cộng đồng sinh viên năng động.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/sinhnhat8"
              className="group flex w-full max-w-[360px] items-center justify-between gap-3 rounded-full bg-[#3949AB] px-6 py-4 text-[15px] font-medium text-white shadow-lg transition-all hover:-translate-y-1 hover:bg-[#283593] hover:shadow-xl sm:w-auto sm:max-w-none sm:px-8 sm:text-base"
            >
              <span className="min-w-0 flex-1 whitespace-nowrap text-center">
                Sinh nhật lần 8
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/gioithieusach26"
              className="group flex w-full max-w-[360px] items-center justify-between gap-3 rounded-full bg-[#1A237E] px-6 py-4 text-[15px] font-medium text-white shadow-lg transition-all hover:-translate-y-1 hover:bg-[#111858] hover:shadow-xl sm:w-auto sm:max-w-none sm:px-8 sm:text-base"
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
              className="flex items-center gap-2 px-8 py-4 bg-white text-gray-700 border border-gray-200 rounded-full font-medium hover:border-gray-300 hover:bg-gray-50 transition-all"
            >
              Tìm hiểu thêm
            </a>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-400 text-sm">
        <p>&copy; {new Date().getFullYear()} BookClub CTUT. All rights reserved.</p>
      </footer>
    </div>
  );
}
