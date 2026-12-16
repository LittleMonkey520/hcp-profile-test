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

const { withOlympusPackageCompat } = require('./vendor/olympus/adapters/b467a4e7688da47efdd8e2fd9bfdb81e3a7070172a72bbf46acb290f786c0793/next.cjs')
const odsPreviousNextConfig = module.exports
module.exports = (...args) => {
  const value = typeof odsPreviousNextConfig === 'function' ? odsPreviousNextConfig(...args) : odsPreviousNextConfig
  return value && typeof value.then === 'function' ? value.then(withOlympusPackageCompat) : withOlympusPackageCompat(value)
}
