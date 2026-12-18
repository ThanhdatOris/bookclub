import HomeHeader from "@/components/HomeHeader";
import {
  CLUB_FACEBOOK_URL,
  getFeaturedEvent,
  portalEvents,
} from "@/data/portalEvents";
import { eventConfig } from "@/lib/config";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Flame,
  Sparkles,
  Users,
} from "lucide-react";
import Link from "next/link";

const clubHighlights = [
  {
    icon: BookOpen,
    title: "Lan tỏa văn hóa đọc",
    description:
      "Khơi gợi niềm yêu sách qua các buổi chia sẻ, giới thiệu tác phẩm và dự án sách gắn với di sản văn hóa.",
  },
  {
    icon: Users,
    title: "Kết nối sinh viên CTUT",
    description:
      "Môi trường năng động để các thế hệ thành viên gặp gỡ, học hỏi và đồng hành cùng nhau từ năm 2018.",
  },
  {
    icon: CalendarDays,
    title: "Sự kiện & Kỷ niệm",
    description:
      "Tổ chức các đêm kỷ niệm thành lập, họp mặt thường niên và minigame tương tác dành cho sinh viên.",
  },
];

export default function RootPage() {
  const featuredEvent = getFeaturedEvent();

  const hotCtaClassName = `group inline-flex min-h-[56px] w-full max-w-[360px] items-center justify-between gap-3 rounded-full border border-white/20 bg-gradient-to-r ${featuredEvent.accentGradient} px-5 py-3.5 text-[15px] font-semibold text-white shadow-[0_18px_42px_rgba(22,31,118,0.45)] transition-all hover:-translate-y-0.5 hover:shadow-[0_22px_52px_rgba(57,73,171,0.55)] active:translate-y-0 sm:w-auto sm:max-w-none sm:px-7 sm:text-base`;

  const hotCtaContent = (
    <>
      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/18 px-2.5 py-1 text-[11px] font-bold tracking-wider uppercase text-white">
        <Flame className="h-3.5 w-3.5 text-amber-300" />
        Hot
      </span>
      <span className="min-w-0 flex-1 truncate text-center sm:px-1">
        {featuredEvent.shortTitle}
      </span>
      <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
    </>
  );

  return (
    <div className="relative min-h-svh overflow-x-hidden bg-[#101733] text-white flex flex-col">
      {/* Ambient Background Layers */}
      <div
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_8%_12%,rgba(92,107,192,0.44),transparent_26rem),radial-gradient(circle_at_92%_10%,rgba(57,73,171,0.36),transparent_24rem),radial-gradient(circle_at_14%_92%,rgba(73,86,178,0.30),transparent_24rem),radial-gradient(circle_at_88%_88%,rgba(34,59,128,0.36),transparent_24rem),linear-gradient(135deg,#101733_0%,#1A237E_48%,#202855_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(180deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:48px_48px] opacity-35"
        aria-hidden="true"
      />

      <HomeHeader title={eventConfig.fullTitle} />

      <main className="relative z-10 flex-1">
        {/* Hero Section — Mobile-first full viewport */}
        <section className="mx-auto flex min-h-svh max-w-4xl flex-col items-center justify-center px-5 pb-12 pt-28 text-center sm:px-6 sm:pt-32">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/16 bg-white/10 px-3.5 py-1.5 backdrop-blur-sm sm:mb-6 sm:px-4">
            <BookOpen className="h-3.5 w-3.5 shrink-0 text-[#DDE3FF] sm:h-4 sm:w-4" />
            <span className="text-[11px] font-semibold tracking-wider uppercase text-[#DDE3FF] sm:text-xs">
              Chào mừng đến với BookClub CTUT
            </span>
          </div>

          <h1 className="mb-5 text-[32px] font-bold leading-[1.12] tracking-tight text-white sm:mb-6 sm:text-5xl md:text-7xl">
            <span className="block sm:whitespace-nowrap">
              Lan tỏa văn hóa đọc
            </span>
            <span className="mt-1 block bg-gradient-to-r from-white to-[#AEB8FF] bg-clip-text text-transparent sm:mt-0 sm:whitespace-nowrap">
              Kết nối tri thức
            </span>
          </h1>

          <p className="mx-auto mb-8 max-w-xl text-base leading-relaxed text-white/78 sm:mb-10 sm:max-w-2xl sm:text-xl">
            Nơi hội tụ những tâm hồn yêu sách tại Trường ĐH Kỹ thuật – Công nghệ
            Cần Thơ, cùng nhau chia sẻ tri thức và xây dựng cộng đồng sinh viên
            năng động.
          </p>

          {/* Single Hot Event CTA */}
          <div className="flex w-full flex-col items-center">
            {featuredEvent.isMultiZone ? (
              <a href={featuredEvent.href} className={hotCtaClassName}>
                {hotCtaContent}
              </a>
            ) : (
              <Link href={featuredEvent.href} className={hotCtaClassName}>
                {hotCtaContent}
              </Link>
            )}

            {/* Pure-text secondary navigation links (no button chrome) */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-medium text-white/80 sm:mt-6 sm:text-[15px]">
              <Link
                href="/events"
                className="group inline-flex min-h-10 items-center gap-1.5 underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                <span>Xem tất cả sự kiện ({portalEvents.length})</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>

              <span className="text-white/30" aria-hidden="true">
                ·
              </span>

              <a
                href={CLUB_FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-10 items-center gap-1 underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                <span>Tìm hiểu thêm</span>
                <ArrowUpRight className="h-4 w-4 opacity-80 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </section>

        {/* Club Introduction Section (#gioi-thieu) */}
        <section
          id="gioi-thieu"
          className="scroll-mt-24 border-t border-white/10 bg-[#0D132B]/45 backdrop-blur-sm"
        >
          <div className="mx-auto max-w-5xl px-5 py-14 sm:px-6 sm:py-20">
            <div className="mx-auto max-w-2xl text-center">
              <div className="mb-3 inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest uppercase text-[#AEB8FF]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Giới thiệu CLB</span>
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
                CLB Sinh viên Yêu thích Sách CTUT
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/72 sm:mt-4 sm:text-base">
                Thành lập từ năm 2018 trực thuộc Đoàn – Hội Trường ĐH Kỹ thuật –
                Công nghệ Cần Thơ, BookClub là nơi lưu giữ những trang sách hay,
                kết nối sinh viên và tổ chức các hoạt động văn hóa đọc giàu cảm
                hứng.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-3 sm:gap-5">
              {clubHighlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/12 bg-white/[0.06] p-5 backdrop-blur-md transition-colors hover:border-white/20 hover:bg-white/[0.09] sm:p-6"
                  >
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#5C6BC0]/25 text-[#DDE3FF] ring-1 ring-white/15">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-semibold text-white sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-[#DDE3FF] sm:mt-10">
              <Link
                href="/events"
                className="group inline-flex min-h-10 items-center gap-1.5 underline-offset-4 hover:text-white hover:underline"
              >
                <span>Khám phá danh sách sự kiện</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <a
                href={CLUB_FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1 text-white/75 underline-offset-4 hover:text-white hover:underline"
              >
                <span>Theo dõi Fanpage CLB</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 py-6 text-center text-xs text-white/55 sm:py-8 sm:text-sm">
        <p>
          &copy; {new Date().getFullYear()} BookClub CTUT. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
