import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  async rewrites() {
    const gioiThieuSachOrigin =
      process.env.GIOITHIEUSACH26_ORIGIN ??
      "https://bookclub-gtsach-26.vercel.app";

    const origin = gioiThieuSachOrigin.replace(/\/$/, "");

    return [
      {
        source: "/gioithieusach26",
        destination: `${origin}/gioithieusach26`,
      },
      {
        source: "/gioithieusach26/:path*",
        destination: `${origin}/gioithieusach26/:path*`,
      },
    ];
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    dangerouslyAllowSVG: true,
    unoptimized: false,
  },
};

export default nextConfig;
