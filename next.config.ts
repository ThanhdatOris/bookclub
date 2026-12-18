import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  async redirects() {
    return [
      {
        source: "/sinhnhat8",
        destination: "/events/sinhnhat8",
        permanent: true,
      },
      {
        source: "/sinhnhat8/:path*",
        destination: "/events/sinhnhat8/:path*",
        permanent: true,
      },
      {
        source: "/102026",
        destination: "/events/102026",
        permanent: true,
      },
      {
        source: "/102026/:path*",
        destination: "/events/102026/:path*",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    const zones = [
      {
        slug: "gioithieusach26",
        origin:
          process.env.GIOITHIEUSACH26_ORIGIN ??
          "https://bookclub-gtsach-26.vercel.app",
      },
      {
        slug: "sinhnhat9",
        origin:
          process.env.SINHNHAT9_ORIGIN ??
          "https://bookclub-sinhnhat9.vercel.app",
      },
      {
        slug: "vanthinh",
        origin:
          process.env.VANTHINH_ORIGIN ?? "https://bookclub-vanthinh.vercel.app",
      },
      {
        slug: "hoangkha",
        origin:
          process.env.HOANGKHA_ORIGIN ?? "https://bookclub-hoangkha.vercel.app",
      },
      {
        slug: "minhtri",
        origin:
          process.env.MINHTRI_ORIGIN ?? "https://bookclub-minhtri.vercel.app",
      },
    ];

    return zones.flatMap(({ slug, origin }) => {
      const normalizedOrigin = origin.replace(/\/$/, "");
      return [
        {
          source: `/${slug}`,
          destination: `${normalizedOrigin}/${slug}`,
        },
        {
          source: `/${slug}/:path*`,
          destination: `${normalizedOrigin}/${slug}/:path*`,
        },
      ];
    });
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    dangerouslyAllowSVG: true,
    unoptimized: false,
  },
};

export default nextConfig;
