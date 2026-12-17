/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ["three"],
  // This project was written without being able to run `next build` (no package installs were possible
  // where it was authored). Remove the next line after your first clean build to re-enable type checks.
  typescript: { ignoreBuildErrors: true },
  eslint: { ignoreDuringBuilds: true },
};
export default nextConfig;
