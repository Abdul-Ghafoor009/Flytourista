const withPWA = require("next-pwa")({
  dest: "public",
  disable: process.env.NODE_ENV === "development",
});

const nextConfig = {
  reactStrictMode: true,
  // Explicitly tell Next.js to use Webpack instead of Turbopack
  experimental: {
    turbo: false,
  },
  // Optional: silence Turbopack warning if needed
  turbopack: {},
};

module.exports = withPWA(nextConfig);
