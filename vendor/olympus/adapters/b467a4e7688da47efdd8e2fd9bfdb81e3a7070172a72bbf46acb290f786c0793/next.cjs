const path = require('node:path')

/** Apply to the Next config; `adapterDir` is the copied package-compat directory. */
function withOlympusPackageCompat(
  nextConfig = {},
  adapterDir = __dirname,
  projectRoot = process.cwd()
) {
  const original = require.resolve('@radix-ui/react-portal', {
    paths: [projectRoot],
  })
  // A global Webpack alias must never silently collapse distinct installed
  // portal versions. Refuse the configuration until the host deduplicates.
  const contexts = [projectRoot]
  try {
    contexts.push(
      path.dirname(require.resolve('radix-ui', { paths: [projectRoot] }))
    )
  } catch {}
  for (const base of contexts) {
    for (const name of [
      'dialog',
      'menu',
      'dropdown-menu',
      'tooltip',
      'popover',
      'select',
      'hover-card',
      'context-menu',
      'menubar',
      'toast',
    ]) {
      let component
      try {
        component = require.resolve(`@radix-ui/react-${name}`, {
          paths: [base],
        })
      } catch {
        continue
      }
      const portal = require.resolve('@radix-ui/react-portal', {
        paths: [path.dirname(component)],
      })
      if (portal !== original)
        throw new Error(
          `Multiple Radix portal installations: ${component} resolves a different portal`
        )
    }
  }
  const previous = nextConfig.webpack
  return {
    ...nextConfig,
    webpack(config, options) {
      const result = previous ? previous(config, options) : config
      if (!result || typeof result !== 'object')
        throw new Error('The previous webpack hook must return a config')
      result.resolve = result.resolve || {}
      result.resolve.alias = result.resolve.alias || {}
      if (Array.isArray(result.resolve.alias))
        throw new Error(
          'Olympus package compatibility requires object-form webpack aliases'
        )
      const bridge = path.resolve(adapterDir, 'portal.tsx')
      for (const [key, value] of Object.entries({
        '@radix-ui/react-portal$': bridge,
        '@olympus-compat-original-radix-portal$': original,
      })) {
        if (result.resolve.alias[key] && result.resolve.alias[key] !== value)
          throw new Error(`Conflicting webpack alias: ${key}`)
        result.resolve.alias[key] = value
      }
      return result
    },
  }
}
module.exports = { withOlympusPackageCompat }
