import type { NextConfig } from "next";

// Keep the established public URLs, including their trailing slash.
const config: NextConfig = {
  trailingSlash: true,
  // Prepared variants work on Workers without an image transformation service.
  images: { loader: "custom", loaderFile: "./image-loader.ts" },
  poweredByHeader: false,
  devIndicators: false,
  agentRules: false,
  async headers() {
    return [{ source: "/:path*", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" }
    ] }];
  }
};
export default config;
