/** @type {import('next').NextConfig} */
const nextConfig = {
  serverExternalPackages: ["puppeteer", "mammoth", "pdf-lib", "ffmpeg-static"],
};

export default nextConfig;
