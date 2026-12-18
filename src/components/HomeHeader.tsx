"use client";

import { getFeaturedEvent } from "@/data/portalEvents";
import { ArrowUpRight, Menu, Sparkles, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  { href: "/", label: "Trang chủ" },
  { href: "/#gioi-thieu", label: "Giới thiệu" },
  { href: "/events", label: "Sự kiện" },
];

type HomeHeaderProps = {
  title: string;
};

export default function HomeHeader({ title }: HomeHeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const featuredEvent = getFeaturedEvent();

  const isNavActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/events") return pathname.startsWith("/events");
    return false;
  };

  const renderCta = (className: string, onClick?: () => void) => {
    const content = (
      <>
        <Sparkles className="h-3.5 w-3.5 shrink-0" />
        <span className="truncate">{featuredEvent.shortTitle}</span>
        {featuredEvent.isMultiZone && (
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-85" />
        )}
      </>
    );

    if (featuredEvent.isMultiZone) {
      return (
        <a href={featuredEvent.href} className={className} onClick={onClick}>
          {content}
        </a>
      );
    }

    return (
      <Link href={featuredEvent.href} className={className} onClick={onClick}>
        {content}
      </Link>
    );
  };

  return (
    <header className="fixed inset-x-2.5 top-2 z-40 mx-auto max-w-6xl rounded-2xl border border-white/70 bg-white/88 shadow-[0_10px_30px_rgba(15,23,42,0.14)] backdrop-blur-xl sm:inset-x-4 sm:top-3 sm:rounded-full">
      <div className="flex min-h-[58px] items-center justify-between gap-2 px-3 py-1.5 sm:min-h-16 sm:px-5 md:px-6">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5"
          aria-label="BookClub CTUT"
          onClick={() => setIsOpen(false)}
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#3949AB]/15 bg-white p-1 shadow-sm sm:h-11 sm:w-11">
            <Image
              src="/logo-bookclub.png"
              alt="BookClub Logo"
              width={44}
              height={44}
              className="h-full w-full object-contain"
            />
          </span>
          <span className="grid min-w-0 text-left">
            <span className="truncate text-sm font-bold leading-tight text-gray-900 md:hidden">
              BookClub CTUT
            </span>
            <span className="hidden truncate text-sm font-semibold tracking-wide text-gray-800 md:block">
              {title}
            </span>
          </span>
        </Link>

        <nav className="hidden md:block" aria-label="Điều hướng chính">
          <ul className="flex items-center gap-1.5 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={
                    isNavActive(item.href)
                      ? "inline-flex min-h-10 items-center rounded-full bg-[#3949AB]/10 px-4 font-semibold text-[#3949AB]"
                      : "inline-flex min-h-10 items-center rounded-full px-4 font-semibold text-gray-600 transition-colors hover:bg-[#3949AB]/6 hover:text-[#3949AB]"
                  }
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pl-1">
              {renderCta(
                "inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#3949AB] px-4 font-semibold text-white shadow-sm transition-colors hover:bg-[#283593]"
              )}
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gray-200/80 bg-white/95 text-gray-700 shadow-sm transition-colors hover:bg-gray-50 md:hidden"
          aria-label={isOpen ? "Đóng menu" : "Mở menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-home-menu"
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <nav
        id="mobile-home-menu"
        className={`absolute left-0 right-0 top-full z-30 mt-2 rounded-2xl border border-white/80 bg-white/95 p-2.5 shadow-2xl shadow-slate-900/20 backdrop-blur-xl md:hidden ${
          isOpen ? "block" : "hidden"
        }`}
        aria-label="Điều hướng mobile"
      >
        <ul className="grid gap-1.5">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={
                  isNavActive(item.href)
                    ? "flex min-h-11 items-center rounded-xl bg-[#3949AB]/10 px-4 py-2.5 text-[15px] font-semibold text-[#3949AB]"
                    : "flex min-h-11 items-center rounded-xl px-4 py-2.5 text-[15px] font-medium text-gray-700 transition-colors hover:bg-gray-100/80"
                }
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="pt-1">
            {renderCta(
              "flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#3949AB] px-4 py-2.5 text-[15px] font-semibold text-white shadow-sm transition-colors hover:bg-[#283593]",
              () => setIsOpen(false)
            )}
          </li>
        </ul>
      </nav>
    </header>
  );
}
