/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',       // <-- required for 'out/' folder
  experimental: {
    appDir: true           // keep this if using app/ directory
  }
}

module.exports = nextConfig

