"use client";

import { motion, useInView } from "framer-motion";
import {
    Award,
    BookOpen,
    Flame,
    Lightbulb,
    PartyPopper,
    Rocket,
    Sparkles,
    Target,
    Trophy
} from "lucide-react";
import { useRef, useState } from "react";
import ImageLightbox from "./ImageLightbox";
import TimelineImage from "./TimelineImage";

// 8 years of CLB history data (2018-2025)
const yearData = [
  {
    year: 2018,
    title: "Khởi đầu",
    subtitle: "Năm thành lập CLB",
    description: "CLB Sinh viên yêu thích sách chính thức được thành lập tại trường ĐH Kỹ thuật - Công nghệ Cần Thơ. Những bước chân đầu tiên của hành trình lan tỏa văn hóa đọc.",
    icon: Sparkles,
    images: ["2018-1.jpg", "2018-2.jpg"],
  },
  {
    year: 2019,
    title: "Phát triển",
    subtitle: "Mở rộng hoạt động",
    description: "Năm đầu tiên tổ chức các buổi đọc sách định kỳ và giao lưu với các CLB khác. Thu hút thêm nhiều thành viên mới đam mê đọc sách.",
    icon: BookOpen,
    images: ["2019-1.jpg", "2019-2.jpg", "2019-3.jpg"],
  },
  {
    year: 2020,
    title: "Thích ứng",
    subtitle: "Vượt qua thử thách",
    description: "Chuyển đổi hoạt động online trong đại dịch COVID-19, duy trì kết nối cộng đồng yêu sách qua các buổi đọc trực tuyến và review sách online.",
    icon: Lightbulb,
    images: ["2020-1.jpg"],
  },
  {
    year: 2021,
    title: "Hồi phục",
    subtitle: "Trở lại mạnh mẽ",
    description: "Kết hợp hoạt động online và offline, mở rộng mạng lưới đối tác. Tổ chức thành công nhiều sự kiện hybrid thu hút đông đảo sinh viên.",
    icon: Target,
    images: ["2021-1.jpg", "2021-2.jpg"],
  },
  {
    year: 2022,
    title: "Bứt phá",
    subtitle: "Sự kiện lớn đầu tiên",
    description: "Tổ chức thành công Ngày hội sách đầu tiên với sự tham gia của hàng trăm sinh viên. Đánh dấu cột mốc quan trọng trong hành trình phát triển.",
    icon: Trophy,
    images: ["2022-1.jpg", "2022-2.jpg"],
  },
  {
    year: 2023,
    title: "Trưởng thành",
    subtitle: "Khẳng định vị thế",
    description: "Được công nhận là CLB xuất sắc cấp trường, tổ chức nhiều workshop chất lượng. Ra mắt podcast về sách và talkshow với tác giả.",
    icon: Award,
    images: ["2023-1.jpg", "2023-2.jpg", "2023-3.jpg"],
  },
  {
    year: 2024,
    title: "Đổi mới",
    subtitle: "Sáng tạo không ngừng",
    description: "Triển khai nhiều hoạt động mới: Book swap, Reading challenge, Literary tour. Xây dựng cộng đồng đọc sách ngày càng lớn mạnh.",
    icon: Flame,
    images: ["2024-1.jpg", "2024-2.jpg"],
  },
  {
    year: 2025,
    title: "Tiếp nối",
    subtitle: "Hướng tới tương lai",
    description: "Tiếp tục phát triển với nhiều dự án mới, chuẩn bị cho lễ kỷ niệm 8 năm thành lập. Một hành trình đáng tự hào với hơn 400 thành viên.",
    icon: Rocket,
    images: ["2025-1.jpg", "2025-2.jpg", "2025-3.jpg", "2025-4.jpg"],
  },
];

// Scroll reveal wrapper
function ScrollReveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

// ===== YEAR 2018: Hero Style - Founding Year =====
function Year2018({ data, onOpenLightbox }: { data: typeof yearData[0]; onOpenLightbox: (year: number, index: number) => void }) {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20 bg-gradient-to-b from-[#3949AB]/5 to-white relative">
      <ScrollReveal>
        <div className="text-center max-w-2xl">
          <svg className="w-16 h-16 text-[#3949AB] fill-current mx-auto mb-6" viewBox="0 0 24 24">
            <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
          </svg>
          <p className="text-[#3949AB] text-6xl md:text-8xl font-light mb-4">{data.year}</p>
          <h3 className="text-3xl md:text-4xl text-gray-800 font-light mb-2" style={{ fontFamily: "serif" }}>
            {data.title}
          </h3>
          <p className="text-[#3949AB]/70 text-lg mb-6">{data.subtitle}</p>
          <div className="w-24 h-0.5 bg-[#3949AB]/30 mx-auto mb-6" />
          <p className="text-gray-600 text-lg leading-relaxed">{data.description}</p>
        </div>
      </ScrollReveal>
      
      <ScrollReveal delay={0.3}>
        <div className="flex gap-4 mt-12">
          {data.images.map((img, i) => (
            <TimelineImage
              key={i}
              src={img}
              alt={`${data.year} - ${i + 1}`}
              year={data.year}
              images={data.images}
              index={i}
              onOpenLightbox={(idx) => onOpenLightbox(data.year, idx)}
              className="w-40 h-40 md:w-56 md:h-56 shadow-lg"
            />
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}

// ===== YEAR 2019: Left-Right Alternating =====
function Year2019({ data, onOpenLightbox }: { data: typeof yearData[0]; onOpenLightbox: (year: number, index: number) => void }) {
  const Icon = data.icon;
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="grid grid-cols-2 gap-3">
                {data.images.slice(0, 2).map((img, i) => (
                  <TimelineImage
                    key={i}
                    src={img}
                    alt={`${data.year} - ${i + 1}`}
                    year={data.year}
                    images={data.images}
                    index={i}
                    onOpenLightbox={(idx) => onOpenLightbox(data.year, idx)}
                    className="shadow-md"
                    aspectRatio="square"
                  />
                ))}
                {data.images[2] && (
                  <div className="col-span-2">
                    <TimelineImage
                      src={data.images[2]}
                      alt={`${data.year} - 3`}
                      year={data.year}
                      images={data.images}
                      index={2}
                      onOpenLightbox={(idx) => onOpenLightbox(data.year, idx)}
                      className="shadow-md"
                      aspectRatio="video"
                    />
                  </div>
                )}
              </div>
            </div>
            
            <div className="order-1 md:order-2 text-center md:text-left">
              <Icon className="w-10 h-10 text-[#3949AB] mb-4 mx-auto md:mx-0" />
              <p className="text-[#3949AB] text-5xl font-light mb-2">{data.year}</p>
              <h3 className="text-2xl text-gray-800 font-light mb-1" style={{ fontFamily: "serif" }}>
                {data.title}
              </h3>
              <p className="text-[#3949AB]/60 text-sm mb-4">{data.subtitle}</p>
              <div className="w-16 h-0.5 bg-[#3949AB]/30 mb-4 mx-auto md:mx-0" />
              <p className="text-gray-600 leading-relaxed">{data.description}</p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

// ===== YEAR 2020: Minimal Single Focus (COVID year) =====
function Year2020({ data, onOpenLightbox }: { data: typeof yearData[0]; onOpenLightbox: (year: number, index: number) => void }) {
  const Icon = data.icon;
  return (
    <section className="py-32 px-6 bg-gray-50">
      <div className="max-w-3xl mx-auto">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-shrink-0">
              <TimelineImage
                src={data.images[0]}
                alt={`${data.year}`}
                year={data.year}
                images={data.images}
                index={0}
                onOpenLightbox={(idx) => onOpenLightbox(data.year, idx)}
                className="w-48 h-48 md:w-64 md:h-64 shadow-lg"
                rounded
              />
            </div>
            
            <div className="text-center md:text-left">
              <Icon className="w-8 h-8 text-[#3949AB] mb-3 mx-auto md:mx-0" />
              <div className="flex items-baseline gap-3 justify-center md:justify-start mb-2">
                <p className="text-[#3949AB] text-4xl font-light">{data.year}</p>
                <span className="text-gray-300">—</span>
                <h3 className="text-xl text-gray-800 font-light" style={{ fontFamily: "serif" }}>
                  {data.title}
                </h3>
              </div>
              <p className="text-[#3949AB]/60 text-sm mb-4">{data.subtitle}</p>
              <p className="text-gray-600 leading-relaxed">{data.description}</p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

// ===== YEAR 2021: Timeline Style =====
function Year2021({ data, onOpenLightbox }: { data: typeof yearData[0]; onOpenLightbox: (year: number, index: number) => void }) {
  const Icon = data.icon;
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <div className="relative">
            <div className="flex flex-col md:flex-row items-center gap-8">
              {/* Year badge */}
              <div className="relative z-10 flex-shrink-0">
                <div className="w-16 h-16 bg-[#3949AB] rounded-full flex items-center justify-center shadow-lg">
                  <Icon className="w-8 h-8 text-white" />
                </div>
              </div>
              
              {/* Content */}
              <div className="flex-1 bg-gray-50 p-8 border-l-4 border-[#3949AB]">
                <p className="text-[#3949AB] text-3xl font-light mb-1">{data.year}</p>
                <h3 className="text-xl text-gray-800 font-light mb-1" style={{ fontFamily: "serif" }}>
                  {data.title}
                </h3>
                <p className="text-[#3949AB]/60 text-sm mb-3">{data.subtitle}</p>
                <p className="text-gray-600 leading-relaxed mb-4">{data.description}</p>
                
                <div className="flex gap-3">
                  {data.images.map((img, i) => (
                    <TimelineImage
                      key={i}
                      src={img}
                      alt={`${data.year} - ${i + 1}`}
                      year={data.year}
                      images={data.images}
                      index={i}
                      onOpenLightbox={(idx) => onOpenLightbox(data.year, idx)}
                      className="w-24 h-24 shadow-md"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

// ===== YEAR 2022: Full-width Feature =====
function Year2022({ data, onOpenLightbox }: { data: typeof yearData[0]; onOpenLightbox: (year: number, index: number) => void }) {
  const Icon = data.icon;
  return (
    <section className="py-24 bg-[#3949AB] text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-40 h-40 border border-white rounded-full" />
        <div className="absolute bottom-10 right-10 w-60 h-60 border border-white rounded-full" />
      </div>
      
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-12">
            <Icon className="w-12 h-12 text-white/80 mx-auto mb-4" />
            <p className="text-white/60 text-sm tracking-[0.3em] uppercase mb-2">{data.year}</p>
            <h3 className="text-4xl md:text-5xl font-light mb-2" style={{ fontFamily: "serif" }}>
              {data.title}
            </h3>
            <p className="text-white/70 text-lg">{data.subtitle}</p>
          </div>
        </ScrollReveal>
        
        <ScrollReveal delay={0.2}>
          <div className="flex gap-4 justify-center mb-12">
            {data.images.map((img, i) => (
              <TimelineImage
                key={i}
                src={img}
                alt={`${data.year} - ${i + 1}`}
                year={data.year}
                images={data.images}
                index={i}
                onOpenLightbox={(idx) => onOpenLightbox(data.year, idx)}
                className="w-48 h-64 shadow-2xl"
                aspectRatio="portrait"
              />
            ))}
          </div>
        </ScrollReveal>
        
        <ScrollReveal delay={0.4}>
          <p className="text-center text-white/80 text-lg max-w-2xl mx-auto leading-relaxed">
            {data.description}
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}

// ===== YEAR 2023: Card Grid =====
function Year2023({ data, onOpenLightbox }: { data: typeof yearData[0]; onOpenLightbox: (year: number, index: number) => void }) {
  const Icon = data.icon;
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <Icon className="w-10 h-10 text-[#3949AB] mx-auto mb-3" />
            <p className="text-[#3949AB] text-4xl font-light mb-1">{data.year}</p>
            <h3 className="text-2xl text-gray-800 font-light" style={{ fontFamily: "serif" }}>
              {data.title}
            </h3>
            <p className="text-[#3949AB]/60 text-sm">{data.subtitle}</p>
          </div>
        </ScrollReveal>
        
        <ScrollReveal delay={0.2}>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12 leading-relaxed">
            {data.description}
          </p>
        </ScrollReveal>
        
        <div className="grid md:grid-cols-3 gap-6">
          {data.images.map((img, i) => (
            <ScrollReveal key={i} delay={0.3 + i * 0.1}>
              <div className="bg-white shadow-lg overflow-hidden group">
                <TimelineImage
                  src={img}
                  alt={`${data.year} - ${i + 1}`}
                  year={data.year}
                  images={data.images}
                  index={i}
                  onOpenLightbox={(idx) => onOpenLightbox(data.year, idx)}
                  aspectRatio="video"
                />
                <div className="p-4 text-center">
                  <p className="text-gray-400 text-xs">Khoảnh khắc {i + 1}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== YEAR 2024: Magazine Style =====
function Year2024({ data, onOpenLightbox }: { data: typeof yearData[0]; onOpenLightbox: (year: number, index: number) => void }) {
  const Icon = data.icon;
  return (
    <section className="py-24 px-6 bg-[#1a1a2e] text-white">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <div className="grid md:grid-cols-2 gap-8">
            <TimelineImage
              src={data.images[0]}
              alt={`${data.year} - Featured`}
              year={data.year}
              images={data.images}
              index={0}
              onOpenLightbox={(idx) => onOpenLightbox(data.year, idx)}
              aspectRatio="portrait"
            />
            
            <div className="flex flex-col justify-center">
              <Icon className="w-10 h-10 text-white/60 mb-4" />
              <p className="text-white/40 text-sm tracking-[0.3em] uppercase mb-2">Năm {data.year}</p>
              <h3 className="text-4xl font-light mb-2" style={{ fontFamily: "serif" }}>
                {data.title}
              </h3>
              <p className="text-white/60 text-lg mb-6">{data.subtitle}</p>
              <div className="w-16 h-0.5 bg-white/30 mb-6" />
              <p className="text-white/70 leading-relaxed mb-8">{data.description}</p>
              
              <div className="flex gap-4">
                {data.images.slice(1).map((img, i) => (
                  <TimelineImage
                    key={i}
                    src={img}
                    alt={`${data.year} - ${i + 2}`}
                    year={data.year}
                    images={data.images}
                    index={i + 1}
                    onOpenLightbox={(idx) => onOpenLightbox(data.year, idx)}
                    className="w-20 h-20"
                  />
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

// ===== YEAR 2025: Grand Finale - Current Year =====
function Year2025({ data, onOpenLightbox }: { data: typeof yearData[0]; onOpenLightbox: (year: number, index: number) => void }) {
  const Icon = data.icon;
  return (
    <section className="py-32 px-6 bg-gradient-to-b from-[#3949AB]/10 to-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-2 h-2 bg-[#3949AB]/30 rounded-full" />
      <div className="absolute top-40 right-20 w-3 h-3 bg-[#3949AB]/20 rounded-full" />
      <div className="absolute bottom-40 left-20 w-4 h-4 bg-[#3949AB]/10 rounded-full" />
      
      <div className="max-w-5xl mx-auto relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <div className="w-20 h-20 bg-[#3949AB] rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
              <Icon className="w-10 h-10 text-white" />
            </div>
            <p className="text-[#3949AB] text-7xl md:text-9xl font-light mb-4">{data.year}</p>
            <h3 className="text-4xl md:text-5xl text-gray-800 font-light mb-3" style={{ fontFamily: "serif" }}>
              {data.title}
            </h3>
            <p className="text-[#3949AB]/70 text-xl">{data.subtitle}</p>
          </div>
        </ScrollReveal>
        
        <ScrollReveal delay={0.2}>
          <p className="text-center text-gray-600 text-lg max-w-2xl mx-auto mb-16 leading-relaxed">
            {data.description}
          </p>
        </ScrollReveal>
        
        <ScrollReveal delay={0.4}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {data.images.map((img, i) => (
              <TimelineImage
                key={i}
                src={img}
                alt={`${data.year} - ${i + 1}`}
                year={data.year}
                images={data.images}
                index={i}
                onOpenLightbox={(idx) => onOpenLightbox(data.year, idx)}
                className="shadow-xl hover:shadow-2xl transition-shadow"
              />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

// ===== 2026: Celebration Teaser =====
function CelebrationSection() {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-white to-[#3949AB]/5">
      <ScrollReveal>
        <div className="max-w-3xl mx-auto text-center">
          <PartyPopper className="w-12 h-12 text-[#3949AB] mx-auto mb-6" />
          <p className="text-[#3949AB] text-sm tracking-[0.3em] uppercase mb-4 font-medium">
            Đầu năm 2026
          </p>
          <h3 className="text-3xl md:text-4xl text-gray-800 font-light mb-4" style={{ fontFamily: "serif" }}>
            Lễ kỷ niệm 8 năm thành lập
          </h3>
          <div className="w-16 h-0.5 bg-[#3949AB]/30 mx-auto mb-6" />
          <p className="text-gray-600 text-lg leading-relaxed max-w-xl mx-auto">
            Hãy cùng chúng tôi nhìn lại hành trình 8 năm và hướng tới tương lai trong lễ kỷ niệm đặc biệt này.
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
}

// Build flat array of all images with year info
const allTimelineImages = yearData.flatMap((year) =>
  year.images.map((src, index) => ({
    src,
    year: year.year,
    index,
  }))
);

// Main Timeline Component
export default function YearTimeline() {
  const [lightboxState, setLightboxState] = useState<{
    isOpen: boolean;
    initialIndex: number;
  }>({
    isOpen: false,
    initialIndex: 0,
  });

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
      <Year2018 data={yearData[0]} onOpenLightbox={handleOpenLightbox} />
      <Year2019 data={yearData[1]} onOpenLightbox={handleOpenLightbox} />
      <Year2020 data={yearData[2]} onOpenLightbox={handleOpenLightbox} />
      <Year2021 data={yearData[3]} onOpenLightbox={handleOpenLightbox} />
      <Year2022 data={yearData[4]} onOpenLightbox={handleOpenLightbox} />
      <Year2023 data={yearData[5]} onOpenLightbox={handleOpenLightbox} />
      <Year2024 data={yearData[6]} onOpenLightbox={handleOpenLightbox} />
      <Year2025 data={yearData[7]} onOpenLightbox={handleOpenLightbox} />
      <CelebrationSection />

      {/* Lightbox - now with all images for seamless navigation */}
      <ImageLightbox
        allImages={allTimelineImages}
        initialIndex={lightboxState.initialIndex}
        isOpen={lightboxState.isOpen}
        onClose={handleCloseLightbox}
      />
    </>
  );
}

