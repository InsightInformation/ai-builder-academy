import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Bundle the course download files with the download route (they are not public).
  outputFileTracingIncludes: {
    "/api/download/[file]": ["./private/materials/**/*"],
  },
};

export default nextConfig;
