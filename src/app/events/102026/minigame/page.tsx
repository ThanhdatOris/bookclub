import CrosswordGame102026 from "@/components/event102026/CrosswordGame102026";
import { Metadata } from "next";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://bookclub.io.vn";

export const metadata: Metadata = {
  title: "Trò Chơi Ô Chữ Bí Mật 20/10 | BookClub CTUT",
  description:
    "Minigame giải đố ô chữ 12 hàng ngang tìm từ khóa bí mật tôn vinh Phụ nữ Việt Nam 20/10 cùng CLB Sinh viên Yêu thích Sách Trường ĐH Kỹ thuật - Công nghệ Cần Thơ.",
  openGraph: {
    title: "Trò Chơi Ô Chữ Bí Mật 20/10 - BookClub CTUT",
    description:
      "Minigame giải ô chữ 12 hàng ngang tìm từ khóa bí mật 20/10 cùng CLB Sinh viên Yêu thích Sách CTUT.",
    type: "website",
    url: `${baseUrl}/events/102026/minigame`,
    images: [
      {
        url: `${baseUrl}/events/102026/og-image.png?v=20261019`,
        width: 1200,
        height: 630,
        alt: "Trò chơi ô chữ 20/10 BookClub CTUT",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Trò Chơi Ô Chữ Bí Mật 20/10 - BookClub CTUT",
    description:
      "Minigame giải ô chữ 12 hàng ngang tìm từ khóa bí mật 20/10 cùng CLB Sinh viên Yêu thích Sách CTUT.",
    images: [`${baseUrl}/events/102026/og-image.png?v=20261019`],
  },
};

export default function MinigamePage() {
  return <CrosswordGame102026 />;
}
