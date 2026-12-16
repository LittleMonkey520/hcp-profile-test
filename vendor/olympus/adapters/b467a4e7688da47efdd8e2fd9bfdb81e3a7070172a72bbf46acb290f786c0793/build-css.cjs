const fs = require('node:fs')
const path = require('node:path')
const { createRequire } = require('node:module')

/** Scope compiled package CSS while keeping generated files out of source control. */
function scopePackageCss(css, postcss) {
  const root = postcss.parse(css)
  const keyframes = new Map()
  root.walkAtRules((rule) => {
    if (rule.name === 'font-face')
      throw new Error('Package stylesheet must use the existing runtime fonts')
    if (['import', 'source', 'plugin', 'theme'].includes(rule.name))
      throw new Error(`Uncompiled package stylesheet rule: @${rule.name}`)
    if (/^(?:-webkit-)?keyframes$/.test(rule.name)) {
      const name = rule.params.trim()
      if (!/^[a-zA-Z_][\w-]*$/.test(name))
        throw new Error(`Unsupported keyframe name: ${name}`)
      keyframes.set(name, `olympus-package-${name}`)
    }
  })
  root.walkAtRules((rule) => {
    if (/^(?:-webkit-)?keyframes$/.test(rule.name))
      rule.params = keyframes.get(rule.params.trim())
  })
  root.walkDecls((decl) => {
    if (
      [
        'animation',
        'animation-name',
        '-webkit-animation',
        '-webkit-animation-name',
      ].includes(decl.prop) ||
      decl.prop.startsWith('--animate-')
    ) {
      for (const [name, replacement] of keyframes) {
        const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
        decl.value = decl.value.replace(
          new RegExp(`(^|[\\s,(])${escaped}(?=[\\s,)]|$)`, 'g'),
          `$1${replacement}`
        )
      }
    }
  })
  root.walkRules((rule) => {
    rule.selector = rule.selector
      .replace(/:host\(([^()]*)\)/g, ':scope$1')
      .replace(/:host\b/g, ':scope')
      .replace(/:root\b/g, ':scope')
  })
  const output = postcss.root()
  const scope = postcss.atRule({
    name: 'scope',
    params: '([data-olympus-package])',
  })
  for (const node of [...root.nodes]) {
    if (
      node.type === 'atrule' &&
      /^(?:property|(?:-webkit-)?keyframes|font-face)$/.test(node.name)
    ) {
      output.append(node)
    } else scope.append(node)
  }
  output.append(scope)
  // Tailwind registrations are document-global even inside @scope. Namespace
  // them so the package cannot change the legacy runtime's custom properties.
  return output.toString().replace(/--tw-([\w-]+)/g, '--olympus-package-tw-$1')
}

async function buildPackageCss(projectRoot, outputFile) {
  const project = path.resolve(projectRoot)
  const projectRequire = createRequire(path.join(project, 'package.json'))
  const postcss = projectRequire('postcss')
  const tailwind = projectRequire('@tailwindcss/postcss')
  for (const specifier of [
    '@olympus/ui/theme.css',
    '@olympus/ui/styles.css',
    '@olympus/charts/styles.css',
    '@olympus/motion/styles.css',
  ])
    projectRequire.resolve(specifier)
  const input = [
    "@import 'tailwindcss' source(none);",
    "@import '@olympus/ui/theme.css';",
    "@import '@olympus/ui/styles.css';",
    "@import '@olympus/charts/styles.css';",
    "@source './node_modules/@olympus/ui/**/*.{js,jsx}';",
    "@source './node_modules/@olympus/charts/**/*.{js,jsx}';",
  ].join('\n')
  const compiled = await postcss([tailwind()]).process(input, {
    from: path.join(project, '.olympus-package-compat-input.css'),
    map: false,
  })
  const result = scopePackageCss(compiled.css, postcss)
  const target = path.resolve(project, outputFile)
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, result)
  return target
}
module.exports = { scopePackageCss, buildPackageCss }
if (require.main === module) {
  const [projectRoot, outputFile] = process.argv.slice(2)
  if (!projectRoot || !outputFile)
    throw new Error('Usage: node build-css.cjs <project-root> <output-file>')
  buildPackageCss(projectRoot, outputFile)
    .then((file) => console.log(`Built ${file}`))
    .catch((error) => {
      console.error(error)
      process.exitCode = 1
    })
}
