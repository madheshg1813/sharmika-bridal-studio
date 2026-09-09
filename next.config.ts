import type { NextConfig } from "next";
import { DEVICE_SIZES, IMAGE_QUALITIES, IMAGE_SIZES } from "./lib/image-config";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    // Setting a custom loader DISABLES Next's built-in /_next/image route, so
    // the choice has to be made here rather than inside the loader: Cloudinary
    // only when a cloud name is configured, otherwise the built-in optimizer.
    ...(process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
      ? { loader: "custom" as const, loaderFile: "./lib/image-loader.ts" }
      : {}),
    formats: ["image/avif", "image/webp"],
    qualities: [...IMAGE_QUALITIES],
    deviceSizes: [...DEVICE_SIZES],
    imageSizes: [...IMAGE_SIZES],
  },
  async redirects() {
    return [
      {
        // Bare domain -> www, which is the canonical host every canonical tag,
        // OpenGraph URL and sitemap entry points at.
        //
        // Today this never fires, because GoDaddy answers the apex itself and
        // the request does not reach Railway at all. It is here so the apex is
        // correct the moment it does — whether that comes from GoDaddy
        // forwarding failing open, a move to Cloudflare, or anyone hitting the
        // host directly. Cheap, and the alternative is two hosts serving the
        // same 29 pages.
        source: "/:path*",
        has: [{ type: "host", value: "shaarmikasbridalstudio.in" }],
        destination: "https://www.shaarmikasbridalstudio.in/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/img/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

export default nextConfig;
