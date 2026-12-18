import HomeHeader from "@/components/HomeHeader";
import {
  getFeaturedEvent,
  portalEvents,
  type PortalEvent,
} from "@/data/portalEvents";
import { eventConfig } from "@/lib/config";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Flame,
  Sparkles,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://bookclub.io.vn";

export const metadata: Metadata = {
  title: `Sự kiện & Hoạt động | ${eventConfig.fullTitle}`,
  description:
    "Tổng hợp các sự kiện, dự án giới thiệu sách, đêm kỷ niệm và minigame của CLB Sinh viên Yêu thích Sách CTUT.",
  openGraph: {
    title: `Sự kiện & Hoạt động — ${eventConfig.fullTitle}`,
    description:
      "Tổng hợp các sự kiện, dự án giới thiệu sách, đêm kỷ niệm và minigame của CLB Sinh viên Yêu thích Sách CTUT.",
    type: "website",
    url: `${baseUrl}/events`,
  },
};

function EventLink({
  event,
  className,
  children,
}: {
  event: Pick<PortalEvent, "href" | "isMultiZone">;
  className: string;
  children: React.ReactNode;
}) {
  if (event.isMultiZone) {
    return (
      <a href={event.href} className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={event.href} className={className}>
      {children}
    </Link>
  );
}

export default function EventsHubPage() {
  const featuredEvent = getFeaturedEvent();
  const otherEvents = portalEvents.filter((e) => e.id !== featuredEvent.id);

  return (
    <div className="relative flex min-h-svh flex-col overflow-x-hidden bg-[#101733] text-white">
      {/* Ambient Background Layers */}
      <div
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_10%_10%,rgba(92,107,192,0.40),transparent_26rem),radial-gradient(circle_at_90%_14%,rgba(57,73,171,0.34),transparent_24rem),radial-gradient(circle_at_50%_95%,rgba(34,59,128,0.35),transparent_28rem),linear-gradient(135deg,#101733_0%,#1A237E_50%,#1B224A_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(180deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px] opacity-30"
        aria-hidden="true"
      />

      <HomeHeader title={eventConfig.fullTitle} />

      <main className="relative z-10 mx-auto w-full max-w-5xl flex-1 px-4 pb-16 pt-24 sm:px-6 sm:pt-32">
        {/* Top Breadcrumb & Title */}
        <div className="mb-8 sm:mb-10">
          <Link
            href="/"
            className="mb-4 inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-[#DDE3FF]/80 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Trang chủ</span>
          </Link>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
                Hoạt động & Sự kiện
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/72 sm:text-base">
                Khám phá dự án đang nổi bật và nhìn lại các sự kiện, đêm kỷ niệm
                cùng minigame của CLB Sinh viên Yêu thích Sách CTUT.
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3 py-1 text-xs font-medium text-white/80">
              <Sparkles className="h-3.5 w-3.5 text-[#AEB8FF]" />
              {portalEvents.length} hoạt động
            </span>
          </div>
        </div>

        {/* Featured Hot Event Card */}
        <section aria-labelledby="featured-event-heading" className="mb-8 sm:mb-10">
          <h2
            id="featured-event-heading"
            className="mb-3 flex items-center gap-1.5 text-xs font-semibold tracking-widest uppercase text-[#AEB8FF]"
          >
            <Flame className="h-3.5 w-3.5 text-amber-300" />
            <span>Sự kiện nổi bật</span>
          </h2>

          <div className="relative overflow-hidden rounded-3xl border border-white/18 bg-white/[0.08] p-5 shadow-[0_20px_50px_rgba(9,13,34,0.45)] backdrop-blur-md sm:p-8">
            <div
              className={`pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${featuredEvent.accentGradient}`}
              aria-hidden="true"
            />

            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/20 px-2.5 py-1 text-amber-200 ring-1 ring-amber-300/30">
                <Flame className="h-3 w-3" />
                {featuredEvent.badgeLabel}
              </span>
              <span className="rounded-full border border-white/15 bg-white/8 px-2.5 py-1 text-white/80">
                {featuredEvent.category}
              </span>
              <span className="inline-flex items-center gap-1 text-white/65">
                <CalendarDays className="h-3.5 w-3.5" />
                {featuredEvent.dateLabel}
              </span>
            </div>

            <div className="mt-4 flex flex-col gap-5 sm:mt-5 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <h3 className="text-xl font-bold leading-snug text-white sm:text-2xl md:text-3xl">
                  {featuredEvent.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#C5CEFF] sm:text-base">
                  {featuredEvent.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-[15px]">
                  {featuredEvent.description}
                </p>
              </div>

              <div className="shrink-0">
                <EventLink
                  event={featuredEvent}
                  className={`group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r ${featuredEvent.accentGradient} px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl sm:w-auto sm:text-[15px]`}
                >
                  <span>Khám phá ngay</span>
                  {featuredEvent.isMultiZone ? (
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  ) : (
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  )}
                </EventLink>
              </div>
            </div>
          </div>
        </section>

        {/* Other Events Grid */}
        {otherEvents.length > 0 && (
          <section aria-labelledby="other-events-heading">
            <h2
              id="other-events-heading"
              className="mb-3 text-xs font-semibold tracking-widest uppercase text-[#AEB8FF]"
            >
              Các sự kiện khác
            </h2>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 sm:gap-5">
              {otherEvents.map((event) => (
                <article
                  key={event.id}
                  className="flex flex-col justify-between rounded-2xl border border-white/14 bg-white/[0.06] p-5 backdrop-blur-md transition-colors hover:border-white/24 hover:bg-white/[0.09] sm:p-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 font-medium text-white/85">
                        {event.badgeLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 text-white/60">
                        <CalendarDays className="h-3.5 w-3.5" />
                        {event.dateLabel}
                      </span>
                    </div>

                    <h3 className="mt-3.5 text-lg font-bold leading-snug text-white sm:text-xl">
                      {event.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#C5CEFF] sm:text-sm">
                      {event.subtitle}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/72">
                      {event.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-4 text-sm font-semibold">
                    <EventLink
                      event={event}
                      className="group inline-flex min-h-10 items-center gap-1.5 text-white underline-offset-4 hover:underline"
                    >
                      <span>Mở trang sự kiện</span>
                      {event.isMultiZone ? (
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      ) : (
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      )}
                    </EventLink>

                    {event.secondaryLinks?.map((secLink) =>
                      secLink.isMultiZone ? (
                        <a
                          key={secLink.href}
                          href={secLink.href}
                          className="inline-flex min-h-10 items-center gap-1 font-medium text-[#C5CEFF] underline-offset-4 hover:text-white hover:underline"
                        >
                          <span>{secLink.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <Link
                          key={secLink.href}
                          href={secLink.href}
                          className="inline-flex min-h-10 items-center gap-1 font-medium text-[#C5CEFF] underline-offset-4 hover:text-white hover:underline"
                        >
                          <span>{secLink.label}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      )
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="relative z-10 border-t border-white/10 py-6 text-center text-xs text-white/55 sm:py-8 sm:text-sm">
        <p>
          &copy; {new Date().getFullYear()} BookClub CTUT. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
