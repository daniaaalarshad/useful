/** @type {import('next').NextConfig} */
const nextConfig = {
  serverExternalPackages: ["puppeteer", "mammoth", "pdf-lib", "ffmpeg-static"],
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "usefulutil.vercel.app" }],
        destination: "https://www.freeutil.online/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
