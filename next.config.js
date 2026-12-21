/** @type {import('next').NextConfig} */
const nextConfig = {
  typedRoutes: true,
  devIndicators: false
}
module.exports = phase => ({
  ...nextConfig,
  // Keep the ODS+ preview separate from manually started Next.js dev servers.
  distDir: phase === 'phase-development-server'
    ? (process.env.ODS_MANAGED_NEXT_DEV === '1' ? '.next-ods-dev' : '.next-dev')
    : '.next',
})

const { withOlympusPackageCompat } = require('./vendor/olympus/adapters/dc30627c624f2b2dfb08d4a2f2245f613ca019c607142acab6938026bbd06e7f/next.cjs')
const odsPreviousNextConfig = module.exports
module.exports = (...args) => {
  const value = typeof odsPreviousNextConfig === 'function' ? odsPreviousNextConfig(...args) : odsPreviousNextConfig
  return value && typeof value.then === 'function' ? value.then(withOlympusPackageCompat) : withOlympusPackageCompat(value)
}
