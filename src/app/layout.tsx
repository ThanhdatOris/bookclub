import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bookclub.io.vn"),
  title: "BookClub CTUT | CLB Sinh viên yêu thích sách",
  description:
    "Không gian kết nối văn hóa đọc, hoạt động sinh viên, sự kiện và các chuyên trang giới thiệu sách của BookClub CTUT.",
  keywords: ["BookClub", "CTUT", "CLB Sách", "Văn hóa đọc", "Cần Thơ"],
  authors: [{ name: "BookClub CTUT" }],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/logo-bookclub.png",
    shortcut: "/logo-bookclub.png",
    apple: "/logo-bookclub.png",
  },
  openGraph: {
    title: "BookClub CTUT | CLB Sinh viên yêu thích sách",
    description:
      "Kết nối văn hóa đọc, hoạt động sinh viên và các chuyên trang giới thiệu sách của BookClub CTUT.",
    url: "/",
    siteName: "BookClub CTUT",
    images: [
      {
        url: "/og-image.png",
        width: 928,
        height: 510,
        alt: "BookClub CTUT - CLB Sinh viên yêu thích sách",
      },
    ],
    type: "website",
    locale: "vi_VN",
  },
  twitter: {
    card: "summary_large_image",
    title: "BookClub CTUT | CLB Sinh viên yêu thích sách",
    description:
      "Kết nối văn hóa đọc, hoạt động sinh viên và các chuyên trang giới thiệu sách của BookClub CTUT.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body
        className={`${playfair.variable} ${inter.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
