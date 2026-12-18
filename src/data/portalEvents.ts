export type PortalEventStatus = "live" | "archive";

export interface PortalEventLink {
  label: string;
  href: string;
  isMultiZone?: boolean;
}

export interface PortalEvent {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  dateLabel: string;
  category: string;
  href: string;
  status: PortalEventStatus;
  /** True if route is served via Next.js Multi-Zones rewrites (use <a> instead of <Link>) */
  isMultiZone?: boolean;
  accentGradient: string;
  badgeLabel: string;
  secondaryLinks?: PortalEventLink[];
}

export const CLUB_FACEBOOK_URL =
  "https://www.facebook.com/profile.php?id=100048446863883";

/**
 * Biến chọn sự kiện Hot hiển thị ở nút CTA chính (Header + Landing + Featured Card).
 * Có thể đổi trực tiếp tại đây hoặc ghi đè bằng biến môi trường NEXT_PUBLIC_FEATURED_EVENT.
 */
export const DEFAULT_FEATURED_EVENT_ID = "gioithieusach26";

export const portalEvents: PortalEvent[] = [
  {
    id: "gioithieusach26",
    title: "Theo dấu Nghi Chi — Giới thiệu sách 26",
    shortTitle: "Giới thiệu sách 26",
    subtitle: "Sách & Khu tưởng niệm Thủ khoa Bùi Hữu Nghĩa",
    description:
      "Hành trình khám phá cuốn sách, cuộc đời, tác phẩm và Khu tưởng niệm Mộ Thủ khoa Bùi Hữu Nghĩa tại Bình Thủy, Cần Thơ.",
    dateLabel: "2026",
    category: "Văn hóa & Di sản",
    href: "/gioithieusach26",
    status: "live",
    isMultiZone: true,
    accentGradient: "from-[#3949AB] via-[#4C5FE0] to-[#6474E8]",
    badgeLabel: "Nổi bật",
  },
  {
    id: "102026",
    title: "Họp mặt Tổng kết 10/2026",
    shortTitle: "Họp mặt 10/2026",
    subtitle: "Tổng kết năm học 2025–2026 & Chào đón Tân thành viên",
    description:
      "Thiệp mời điện tử cá nhân hóa, lịch trình buổi họp mặt chào mừng 20/10 và minigame Giải ô chữ bí mật tương tác sân khấu.",
    dateLabel: "19/10/2026",
    category: "Họp mặt & Minigame",
    href: "/events/102026",
    status: "archive",
    isMultiZone: false,
    accentGradient: "from-[#C2185B] via-[#7B1FA2] to-[#3949AB]",
    badgeLabel: "Đã tổ chức",
    secondaryLinks: [
      {
        label: "Minigame Ô chữ",
        href: "/events/102026/minigame",
        isMultiZone: false,
      },
    ],
  },
  {
    id: "sinhnhat8",
    title: "Lễ Kỷ Niệm 8 Năm Thành Lập",
    shortTitle: "Sinh nhật lần 8",
    subtitle: "Hành trình 8 năm lan tỏa văn hóa đọc (2018–2025)",
    description:
      "Thiệp mời trực tuyến tra cứu theo MSSV, không gian dòng thời gian kỷ niệm qua các năm, xác nhận tham dự và tường lời chúc.",
    dateLabel: "14/01/2026",
    category: "Lễ kỷ niệm",
    href: "/events/sinhnhat8",
    status: "archive",
    isMultiZone: false,
    accentGradient: "from-[#4338CA] via-[#3949AB] to-[#283593]",
    badgeLabel: "Lưu trữ",
  },
];

export function getFeaturedEvent(): PortalEvent {
  const configuredId =
    process.env.NEXT_PUBLIC_FEATURED_EVENT?.trim() || DEFAULT_FEATURED_EVENT_ID;
  return (
    portalEvents.find((event) => event.id === configuredId) ?? portalEvents[0]
  );
}
