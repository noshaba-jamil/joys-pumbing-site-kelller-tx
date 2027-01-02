/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  trailingSlash: true, // approved URL structure uses trailing slashes
  async redirects() {
    return [
      // The old Keller page is consolidated into the homepage. Both forms are listed so either URL matches.
      { source: "/keller-tx-plumber", destination: "/", statusCode: 301 },
      { source: "/keller-tx-plumber/", destination: "/", statusCode: 301 },
      // Alternate address for the reverse osmosis page.
      { source: "/services/reverse-osmosis-systems/", destination: "/services/reverse-osmosis/", statusCode: 301 },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          // Limits framing, plugins, base URL and form targets. Script sources are left open because analytics and the map embed need them.
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'; object-src 'none'; base-uri 'self'; form-action 'self'" },
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
        ],
      },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "images.pexels.com" }],
  },
};

export default nextConfig;