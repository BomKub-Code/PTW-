import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      // The admin panel opens on its demo requests. Done here rather than in a
      // page so navigation validation never renders a redirect-only route.
      { source: "/admin", destination: "/admin/leads", permanent: false },
    ];
  },
};

export default nextConfig;
