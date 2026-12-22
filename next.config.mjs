const isGithubPagesBuild = process.env.GITHUB_PAGES === "true";

/** @type {import("next").NextConfig} */
const nextConfig = isGithubPagesBuild
  ? {
      output: "export",
      basePath: "/lqa-portfolio",
      trailingSlash: true,
      images: {
        unoptimized: true,
      },
    }
  : {};

export default nextConfig;
