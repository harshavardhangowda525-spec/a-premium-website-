import type { NextConfig } from "next";

/** STATIC_EXPORT=1 writes a fully static site to /out for hosts such as Cloudflare. */
const isStatic = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  ...(isStatic
    ? {
        output: "export",
        images: { loader: "custom", loaderFile: "./src/lib/static-image-loader.ts", deviceSizes: [640, 1080, 1600], imageSizes: [256, 384] },
      }
    : { images: { formats: ["image/avif", "image/webp"] } }),
};

export default nextConfig;
