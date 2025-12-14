import { ArrowLeft, FileQuestion } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6">
      <div className="text-center max-w-md">
        {/* Icon */}
        <div className="w-20 h-20 bg-[#3949AB]/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <FileQuestion className="w-10 h-10 text-[#3949AB]" />
        </div>

        <h1 className="text-2xl text-gray-800 font-light mb-3" style={{ fontFamily: "serif" }}>
          Không tìm thấy thiệp mời
        </h1>

        <p className="text-gray-500 mb-8">
          Mã thiệp không tồn tại hoặc đã hết hạn. Vui lòng kiểm tra lại link hoặc liên hệ Ban tổ chức.
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-8 py-4 bg-[#3949AB] text-white hover:bg-[#283593] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="tracking-wider text-sm uppercase">Về trang chủ</span>
        </Link>
      </div>
    </div>
  );
}
