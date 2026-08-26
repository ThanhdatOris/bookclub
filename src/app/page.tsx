import { eventConfig } from "@/lib/config";
import { ArrowRight, BookOpen, Landmark } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function RootPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <header className="py-6 px-6 flex justify-between items-center border-b border-gray-100">
        <div className="flex items-center gap-3">
          <Image
            src="/logo-bookclub.png"
            alt="BookClub Logo"
            width={40}
            height={40}
            className="rounded-full"
          />
          <span className="font-medium text-gray-800 tracking-wide text-sm hidden md:block">
            {eventConfig.fullTitle}
          </span>
        </div>
        <nav>
          <ul className="flex flex-wrap justify-end gap-x-4 gap-y-2 text-xs sm:text-sm text-gray-500">
            <li><Link href="#" className="hover:text-[#3949AB] transition-colors">Trang chủ</Link></li>
            <li><Link href="#" className="hover:text-[#3949AB] transition-colors">Giới thiệu</Link></li>
            <li><Link href="#" className="hover:text-[#3949AB] transition-colors">Hoạt động</Link></li>
            <li>
              <Link
                href="/gioithieusach26"
                className="font-medium text-[#3949AB] hover:text-[#283593] transition-colors"
              >
                Giới thiệu sách 26
              </Link>
            </li>
          </ul>
        </nav>
      </header>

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
              className="group flex items-center gap-2 px-8 py-4 bg-[#3949AB] text-white rounded-full font-medium shadow-lg hover:shadow-xl hover:bg-[#283593] transition-all transform hover:-translate-y-1"
            >
              <span>Tham gia sự kiện Sinh Nhật lần 8</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/gioithieusach26"
              className="group flex items-center gap-2 px-8 py-4 bg-[#1A237E] text-white rounded-full font-medium shadow-lg hover:shadow-xl hover:bg-[#111858] transition-all transform hover:-translate-y-1"
            >
              <Landmark className="w-5 h-5" />
              <span>Khám phá Giới thiệu sách 26</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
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
