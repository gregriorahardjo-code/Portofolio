/** @type {import('next').NextConfig} */
const nextConfig = {
  // the poster and slides now live with project 01
  async redirects() {
    return [
      { source: "/projects/research-internship-2026", destination: "/projects/ultrasonic-horn", permanent: true },
    ];
  },
};

export default nextConfig;
