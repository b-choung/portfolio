import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Project thumbnails are hosted as GitHub user attachments.
    remotePatterns: [new URL("https://github.com/user-attachments/assets/**")],
  },
};

export default nextConfig;
