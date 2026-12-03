import type { NextConfig } from "next";

// next/image refuses to optimize a remote image unless its host is
// explicitly allow-listed — spec 11's uploaded screenshots are served
// from Supabase Storage's public bucket URL, not /public. Derived from
// the same env var src/lib/projects.ts already reads, not a hardcoded
// hostname, so this doesn't silently break if the Supabase project
// ever changes.
const supabaseHostname = process.env.NEXT_PUBLIC_SUPABASE_URL
  ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname
  : undefined;

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: supabaseHostname
      ? [
          {
            protocol: "https",
            hostname: supabaseHostname,
            pathname: "/storage/v1/object/public/**",
          },
        ]
      : [],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
