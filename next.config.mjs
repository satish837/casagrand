/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep API routes enabled by default so `/api/salesforce` works in production.
  // Only use static export when explicitly requested for static hosting builds.
  ...(process.env.NEXT_STATIC_EXPORT === "true" ? { output: "export" } : {}),
  images: {
    unoptimized: true,
  }
};

export default nextConfig;
