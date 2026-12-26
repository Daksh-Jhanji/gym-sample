import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { qualities: [75, 85] },
  outputFileTracingIncludes: { "/og/[design]": ["./src/assets/og/**/*", "./public/images/**/*"] },
  outputFileTracingExcludes: { "*": ["./reference/**/*"] },
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
