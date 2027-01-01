/** @type {import("next").NextConfig} */
export default {
  distDir: process.env.DIST_DIR || ".next",
  experimental: { serverActions: { bodySizeLimit: "6mb" } },
  images: {
    // Photos come from Convex storage; Next resizes them for each screen and caches the result.
    remotePatterns: [new URL("https://laudable-starling-397.convex.cloud/api/storage/**")],
    qualities: [75, 90],
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
};
