import { createMDX } from "fumadocs-mdx/next"

const withMDX = createMDX()

const exportPages = process.env.STATIC_EXPORT === "1"

export default withMDX({
  output: exportPages ? "export" : undefined,
  experimental: exportPages ? { cpus: 2 } : {},
  images: { unoptimized: exportPages },
})
