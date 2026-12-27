import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

// New PDF bytes produce a new link in both server and client bundles.
const resumeVersion = createHash("sha256")
  .update(readFileSync(new URL("./public/Resume.pdf", import.meta.url)))
  .digest("hex")
  .slice(0, 12);

/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingIncludes: {
    "/api/admin/letters": ["./assets/letters/**/*"],
    "/api/admin/letters/send": ["./assets/letters/**/*"],
    "/api/admin/letters/worker": ["./node_modules/pdfjs-dist/build/pdf.worker.min.mjs"],
  },
  env: {
    NEXT_PUBLIC_RESUME_VERSION: resumeVersion,
  },
  async headers() {
    return [{
      source: "/Resume.pdf",
      headers: [{ key: "Cache-Control", value: "no-store, max-age=0" }],
    }];
  },
  // Keep production builds from overwriting a running dev server's chunks.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
  // Transpile ESM-only packages that Next.js needs to process
  transpilePackages: ["three", "@splinetool/runtime"],

  experimental: {
    optimizePackageImports: ["lucide-react", "react-icons", "framer-motion"],
  },

  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85, 90, 95],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
