"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  BookOpen,
  ChevronDown,
  Flame,
  Lightbulb,
  Rocket,
  Sparkles,
  Target,
  Trophy
} from "lucide-react";
import { Suspense, useState } from "react";
import ImageLightbox from "./ImageLightbox";
import {
  CelebrationSection,
  Year2018,
  Year2019,
  Year2020,
  Year2021,
  Year2022,
  Year2023,
  Year2024,
  Year2025,
  YearData,
  YearSkeleton
} from "./Years";

// 8 years of CLB history data (2018-2025)
const yearData: YearData[] = [
  {
    year: 2018,
    title: "Khởi đầu",
    subtitle: "Năm thành lập CLB",
    description: "CLB Sinh viên yêu thích sách chính thức được thành lập tại trường ĐH Kỹ thuật - Công nghệ Cần Thơ. Những bước chân đầu tiên của hành trình lan tỏa văn hóa đọc.",
    icon: Sparkles,
    images: ["2018-1.png"],
  },
  {
    year: 2019,
    title: "Phát triển",
    subtitle: "Mở rộng hoạt động",
    description: "Năm đầu tiên tổ chức các buổi đọc sách định kỳ và giao lưu với các CLB khác. Thu hút thêm nhiều thành viên mới đam mê đọc sách.",
    icon: BookOpen,
    images: ["2019-1.png", "2019-2.png"],
  },
  {
    year: 2020,
    title: "Thích ứng",
    subtitle: "Vượt qua thử thách",
    description: "Chuyển đổi hoạt động online trong đại dịch COVID-19, duy trì kết nối cộng đồng yêu sách qua các buổi đọc trực tuyến và review sách online.",
    icon: Lightbulb,
    images: ["2020-1.jpg", "2020-2.jpg", "2020-3.jpg", "2020-4.jpg", "2020-5.jpg", "2020-6.jpg", "2020-7.jpg"],
  },
  {
    year: 2021,
    title: "Hồi phục",
    subtitle: "Trở lại mạnh mẽ",
    description: "Kết hợp hoạt động online và offline, mở rộng mạng lưới đối tác. Tổ chức thành công nhiều sự kiện hybrid thu hút đông đảo sinh viên.",
    icon: Target,
    images: ["2021-1.jpg", "2021-2.jpg", "2021-3.jpg", "2021-4.jpg", "2021-5.jpg", "2021-6.jpg", "2021-7.jpg", "2021-8.jpg"],
  },
  {
    year: 2022,
    title: "Bứt phá",
    subtitle: "Sự kiện lớn đầu tiên",
    description: "Tổ chức thành công Ngày hội sách đầu tiên với sự tham gia của hàng trăm sinh viên. Đánh dấu cột mốc quan trọng trong hành trình phát triển.",
    icon: Trophy,
    images: ["2022-1.jpg", "2022-2.jpg", "2022-3.jpg", "2022-4.jpg", "2022-5.jpg", "2022-6.jpg", "2022-7.jpg", "2022-8.jpg", "2022-9.jpg", "2022-10.jpg"],
  },
  {
    year: 2023,
    title: "Trưởng thành",
    subtitle: "Khẳng định vị thế",
    description: "Được công nhận là CLB xuất sắc cấp trường, tổ chức nhiều workshop chất lượng. Ra mắt podcast về sách và talkshow với tác giả.",
    icon: Award,
    images: ["2023-1.jpg", "2023-2.jpg", "2023-3.jpg", "2023-4.jpg", "2023-5.jpg", "2023-6.jpg", "2023-7.jpg", "2023-8.jpg", "2023-9.jpg", "2023-10.jpg"],
  },
  {
    year: 2024,
    title: "Đổi mới",
    subtitle: "Sáng tạo không ngừng",
    description: "Triển khai nhiều hoạt động mới: Book swap, Reading challenge, Literary tour. Xây dựng cộng đồng đọc sách ngày càng lớn mạnh.",
    icon: Flame,
    images: ["2024-1.jpg", "2024-2.jpg", "2024-3.jpg", "2024-4.jpg", "2024-5.jpg", "2024-6.jpg", "2024-7.jpg", "2024-8.jpg", "2024-9.jpg", "2024-10.jpg"],
  },
  {
    year: 2025,
    title: "Tiếp nối",
    subtitle: "Hướng tới tương lai",
    description: "Tiếp tục phát triển với nhiều dự án mới, chuẩn bị cho lễ kỷ niệm 8 năm thành lập. Một hành trình đáng tự hào với hơn 400 thành viên.",
    icon: Rocket,
    images: ["2025-1.jpg", "2025-2.jpg", "2025-3.jpg", "2025-4.jpg", "2025-5.jpg", "2025-6.jpg", "2025-7.jpg", "2025-8.jpg", "2025-9.jpg", "2025-10.jpg"],
  },
];

// Build flat array of all images with year info for lightbox navigation
const allTimelineImages = yearData.flatMap((year) =>
  year.images.map((src, index) => ({
    src,
    year: year.year,
    index,
  }))
);

// Timeline Intro/Trigger Section
function TimelineIntro({ onStart }: { onStart: () => void }) {
  return (
    <section className="min-h-[60vh] flex flex-col items-center justify-center px-6 py-20 bg-gradient-to-b from-white via-[#3949AB]/5 to-[#3949AB]/10 relative overflow-hidden">
      {/* Decorative floating elements */}
      <motion.div
        className="absolute top-20 left-[10%] w-3 h-3 bg-[#3949AB]/20 rounded-full"
        animate={{ y: [0, -20, 0], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div
        className="absolute top-40 right-[15%] w-4 h-4 bg-[#3949AB]/15 rounded-full"
        animate={{ y: [0, 20, 0], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
      />
      <motion.div
        className="absolute bottom-32 left-[20%] w-2 h-2 bg-[#3949AB]/25 rounded-full"
        animate={{ y: [0, -15, 0], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-2xl"
      >
        {/* Year badges */}
        <div className="flex justify-center gap-2 mb-8 flex-wrap">
          {["2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025"].map((year, i) => (
            <motion.span
              key={year}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="px-3 py-1 bg-white/80 backdrop-blur-sm text-[#3949AB] text-sm font-medium rounded-full shadow-sm border border-[#3949AB]/10"
            >
              {year}
            </motion.span>
          ))}
        </div>

        <h2 className="text-3xl md:text-5xl text-gray-800 font-light mb-4" style={{ fontFamily: "serif" }}>
          Hành trình 8 năm
        </h2>
        <p className="text-[#3949AB] text-lg mb-2">2018 — 2025</p>
        <div className="w-16 h-0.5 bg-[#3949AB]/30 mx-auto mb-6" />
        <p className="text-gray-600 leading-relaxed mb-10">
          Cùng nhìn lại những khoảnh khắc đáng nhớ trong suốt 8 năm hình thành và phát triển của CLB Sinh viên yêu thích sách.
        </p>

        {/* Start button */}
        <motion.button
          onClick={onStart}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          className="group relative inline-flex items-center gap-3 px-8 py-4 bg-[#3949AB] text-white rounded-full shadow-lg hover:shadow-xl transition-all"
        >
          <span className="text-lg font-medium">Khám phá ngay</span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown className="w-5 h-5" />
          </motion.div>
          {/* Glow effect */}
          <div className="absolute inset-0 rounded-full bg-[#3949AB] blur-xl opacity-30 group-hover:opacity-50 transition-opacity" />
        </motion.button>
      </motion.div>
    </section>
  );
}

// Main Timeline Component
export default function YearTimeline() {
  const [isTimelineActive, setIsTimelineActive] = useState(false);
  const [lightboxState, setLightboxState] = useState<{
    isOpen: boolean;
    initialIndex: number;
  }>({
    isOpen: false,
    initialIndex: 0,
  });

  const handleStartTimeline = () => {
    setIsTimelineActive(true);
  };

  const handleOpenLightbox = (year: number, imageIndexInYear: number) => {
    // Find global index in allTimelineImages
    let globalIndex = 0;
    for (const yearInfo of yearData) {
      if (yearInfo.year === year) {
        globalIndex += imageIndexInYear;
        break;
      }
      globalIndex += yearInfo.images.length;
    }
    
    setLightboxState({
      isOpen: true,
      initialIndex: globalIndex,
    });
  };

  const handleCloseLightbox = () => {
    setLightboxState((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {!isTimelineActive ? (
          <motion.div
            key="intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.5 }}
          >
            <TimelineIntro onStart={handleStartTimeline} />
          </motion.div>
        ) : (
          <motion.div
            key="timeline"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Suspense fallback={<YearSkeleton variant="hero" />}>
              <Year2018 data={yearData[0]} onOpenLightbox={handleOpenLightbox} />
            </Suspense>
            
            <Suspense fallback={<YearSkeleton />}>
              <Year2019 data={yearData[1]} onOpenLightbox={handleOpenLightbox} />
            </Suspense>
            
            <Suspense fallback={<YearSkeleton />}>
              <Year2020 data={yearData[2]} onOpenLightbox={handleOpenLightbox} />
            </Suspense>
            
            <Suspense fallback={<YearSkeleton />}>
              <Year2021 data={yearData[3]} onOpenLightbox={handleOpenLightbox} />
            </Suspense>
            
            <Suspense fallback={<YearSkeleton variant="dark" />}>
              <Year2022 data={yearData[4]} onOpenLightbox={handleOpenLightbox} />
            </Suspense>
            
            <Suspense fallback={<YearSkeleton />}>
              <Year2023 data={yearData[5]} onOpenLightbox={handleOpenLightbox} />
            </Suspense>
            
            <Suspense fallback={<YearSkeleton variant="dark" />}>
              <Year2024 data={yearData[6]} onOpenLightbox={handleOpenLightbox} />
            </Suspense>
            
            <Suspense fallback={<YearSkeleton variant="hero" />}>
              <Year2025 data={yearData[7]} onOpenLightbox={handleOpenLightbox} />
            </Suspense>
            
            <CelebrationSection />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox - seamless navigation through all years */}
      <ImageLightbox
        allImages={allTimelineImages}
        initialIndex={lightboxState.initialIndex}
        isOpen={lightboxState.isOpen}
        onClose={handleCloseLightbox}
      />
    </>
  );
}
