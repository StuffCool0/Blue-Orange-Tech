import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  // Add image domains, headers, redirects etc. here as the site grows.
};

// Makes Cloudflare bindings (D1, KV, Images, …) available during `next dev`.
initOpenNextCloudflareForDev();

export default nextConfig;
