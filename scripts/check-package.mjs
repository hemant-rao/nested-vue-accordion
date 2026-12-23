#!/usr/bin/env node
/**
 * Publish-surface guard.
 *
 * Runs `npm pack --dry-run`, then checks that:
 *   1. every public entry point declared in package.json is inside the tarball;
 *   2. required docs/types/CSS files are present;
 *   3. development-only files (playground, scripts, configs) never leak.
 *
 * The playground must never be published, and the npm entry points must never
 * point at files the build no longer emits.
 */
import { execSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

const repoRoot = fileURLToPath(new URL('..', import.meta.url))
const pkg = JSON.parse(readFileSync(join(repoRoot, 'package.json'), 'utf8'))

function fail(message) {
  console.error(`\n✗ ${message}`)
  process.exitCode = 1
}

console.log('Packing the library surface (dry run)…\n')

let raw
try {
  raw = execSync('npm pack --dry-run --json --ignore-scripts', {
    cwd: repoRoot,
    encoding: 'utf8',
  })
} catch (error) {
  fail(`npm pack failed.\n${error.stdout || error.message}`)
  process.exit(1)
}

const jsonStart = raw.indexOf('[')
if (jsonStart === -1) {
  fail(`Could not find JSON in npm pack output:\n${raw}`)
  process.exit(1)
}

let pack
try {
  pack = JSON.parse(raw.slice(jsonStart))[0]
} catch (error) {
  fail(`Could not parse npm pack output: ${error.message}`)
  process.exit(1)
}

const files = new Set((pack.files || []).map((file) => file.path.replace(/\\/g, '/')))
const normalized = (value) => String(value || '').replace(/^\.\//, '').replace(/\\/g, '/')

const required = [
  'package.json',
  'README.md',
  'LICENSE',
  'llms.txt',
  'AGENTS.md',
  'types/index.d.ts',
  'dist/nested-vue-accordion.esm.js',
  'dist/nested-vue-accordion.cjs',
  'dist/nested-vue-accordion.umd.js',
  'dist/nested-vue-accordion.css',
]

const surface = new Set()
function addSurface(value) {
  if (typeof value === 'string' && value && !value.includes('*')) {
    surface.add(normalized(value))
  }
}

addSurface(pkg.main)
addSurface(pkg.module)
addSurface(pkg.types)
addSurface(pkg.style)
addSurface(pkg.unpkg)
addSurface(pkg.jsdelivr)

const rootExport = pkg.exports && pkg.exports['.']
if (typeof rootExport === 'string') {
  addSurface(rootExport)
} else if (rootExport && typeof rootExport === 'object') {
  Object.values(rootExport).forEach(addSurface)
}
if (pkg.exports && typeof pkg.exports['./style.css'] === 'string') {
  addSurface(pkg.exports['./style.css'])
}
if (pkg.exports && typeof pkg.exports['./package.json'] === 'string') {
  addSurface(pkg.exports['./package.json'])
}

const forbiddenPrefixes = [
  'playground/',
  'scripts/',
  'node_modules/',
  'public/',
  '.github/',
]
const forbiddenFiles = new Set([
  'vue.config.js',
  'vite.lib.config.mjs',
  'babel.config.js',
  'jsconfig.json',
  'src/main.js',
  'src/App.vue',
])

const missingRequired = required.filter((file) => !files.has(file))
const missingSurface = [...surface].filter((file) => !files.has(file))
const leaks = [...files].filter(
  (file) =>
    forbiddenPrefixes.some((prefix) => file.startsWith(prefix)) ||
    forbiddenFiles.has(file)
)

console.log(`Tarball: ${pkg.name}@${pkg.version}`)
console.log(
  `Files:   ${files.size} · packed ${(pack.size / 1024).toFixed(1)} kB · unpacked ${(
    pack.unpackedSize / 1024
  ).toFixed(1)} kB\n`
)

if (missingRequired.length) {
  fail(`Missing required publish files:\n  - ${missingRequired.join('\n  - ')}`)
} else {
  console.log(`✓ Required files present (${required.length})`)
}

if (missingSurface.length) {
  fail(
    `package.json points at files that are not in the tarball:\n  - ${missingSurface.join(
      '\n  - '
    )}`
  )
} else {
  console.log(`✓ Every declared entry point resolves inside the tarball (${surface.size})`)
}

if (leaks.length) {
  fail(`Development files leaked into the tarball:\n  - ${leaks.join('\n  - ')}`)
} else {
  console.log('✓ playground/, scripts/ and build configs are excluded')
}

if (process.exitCode) {
  console.error('\nPackage check failed.')
} else {
  console.log('\nPackage check passed. Safe to publish.')
}
