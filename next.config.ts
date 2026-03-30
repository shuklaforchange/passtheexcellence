import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  trailingSlash: false,
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "passtheexcellence.com" }],
        destination: "https://www.passtheexcellence.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
