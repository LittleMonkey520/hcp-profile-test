const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const { spawnSync } = require('node:child_process')

test('verification distinguishes current, stale, and incomplete copies', (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'olympus-verify-'))
  t.after(() => fs.rmSync(root, { recursive: true, force: true }))
  for (const dir of ['src/design-system/tokens', 'src/components/zeta', 'src/components/shadcn', 'src/components/shadcncraft', 'src/icons', 'bin']) {
    fs.mkdirSync(path.join(root, dir), { recursive: true })
  }
  for (const [file, content] of Object.entries({
    'design-manifest.json': '{}', 'shell-constraints.json': '{}', 'AGENTS.md': '',
    'src/design-system/meta.json': JSON.stringify({ source: 'olympus', commit: 'local' }),
    'tailwind.config.ts': 'olympusTailwindConfig',
    'bin/git': '#!/bin/sh\nprintf "%s\\trefs/heads/main\\n" "$TEST_REMOTE_COMMIT"\n',
  })) fs.writeFileSync(path.join(root, file), content)
  fs.chmodSync(path.join(root, 'bin/git'), 0o755)

  function verify(remote) {
    return spawnSync('bash', [path.join(__dirname, 'verify-design-system.sh'), root], {
      encoding: 'utf8', env: { ...process.env, PATH: `${root}/bin:${process.env.PATH}`, PROTOTYPE_OLYMPUS_REPOSITORY: 'fixture', TEST_REMOTE_COMMIT: remote },
    })
  }
  assert.equal(verify('local').status, 0)
  const stale = verify('newer')
  assert.equal(stale.status, 0)
  assert.match(stale.stdout, /installed copy is complete and can be used/)
  fs.rmSync(path.join(root, 'src/components/zeta'), { recursive: true })
  const incomplete = verify('newer')
  assert.equal(incomplete.status, 1, 'an incomplete copy must not be classified as stale-only')
  assert.doesNotMatch(incomplete.stdout, /installed copy is complete and can be used/)
})
