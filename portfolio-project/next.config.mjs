/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  // Empty for a user site (sonalkethaka.github.io). Set to "/portfolio" for a project site.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  trailingSlash: true,
  images: { unoptimized: true },
  outputFileTracingRoot: import.meta.dirname,
};

export default nextConfig;
