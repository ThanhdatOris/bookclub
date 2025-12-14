import { BookOpen } from "lucide-react";

export default function Loading() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
      {/* Skeleton envelope */}
      <div className="max-w-md w-full bg-gray-50 border-2 border-gray-100 p-10 space-y-6">
        {/* Logo skeletons */}
        <div className="flex justify-center gap-4">
          <div className="w-16 h-16 rounded-full skeleton" />
          <div className="w-16 h-16 rounded-full skeleton" />
        </div>

        {/* Title skeleton */}
        <div className="space-y-3">
          <div className="h-3 w-24 mx-auto skeleton rounded" />
          <div className="h-px w-16 mx-auto bg-gray-200" />
        </div>

        {/* Name skeleton */}
        <div className="space-y-3">
          <div className="h-4 w-20 mx-auto skeleton rounded" />
          <div className="h-8 w-48 mx-auto skeleton rounded" />
          <div className="h-4 w-32 mx-auto skeleton rounded" />
        </div>

        {/* Button skeleton */}
        <div className="h-12 w-40 mx-auto skeleton rounded" />
      </div>

      <div className="flex items-center gap-2 text-gray-300 text-xs tracking-[0.3em] uppercase mt-8">
        <BookOpen className="w-4 h-4 animate-pulse" />
        <span>Đang tải thiệp mời...</span>
      </div>
    </div>
  );
}
