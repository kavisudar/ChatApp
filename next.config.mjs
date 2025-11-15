/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,

  experimental: {
    turbopack: false, // Disable Turbopack to confirm the error source
  },
};

export default nextConfig;
