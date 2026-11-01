const sectionRedirects = {
  dashboard: "origin",
  skills: "jutsu",
  experience: "missions",
  projects: "techniques",
  articles: "scrolls",
  education: "academy",
  contact: "crow",
  cv: "crow",
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return Object.entries(sectionRedirects).map(([from, to]) => ({
      source: `/${from}`,
      destination: `/#${to}`,
      permanent: true,
    }))
  },
}

module.exports = nextConfig
