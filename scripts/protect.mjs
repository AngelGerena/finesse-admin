// Finesse Media code protection. Runs on dist/ AFTER copy-static.mjs.
//
// What it does to the PUBLISHED copy only (the repo keeps the clean, readable source):
//   - admin/back-office JS (any path containing /admin/)  -> obfuscated (javascript-obfuscator)
//   - all other site JS                                    -> minified, comments stripped (terser)
//   - CSS                                                  -> comments stripped, whitespace collapsed
//   - HTML                                                 -> HTML comments stripped (not inside <script>/<style>)
//   - every JS/CSS file gets a copyright + build fingerprint banner (proof of ownership)
//
// Skipped: *.min.js, anything under /vendor/, and the Vite app bundle in dist/assets (already minified).
// Turn off for a debug deploy with  PROTECT=0  in the Netlify environment.
// A file that fails to process is published as-is (with a warning) so a deploy never breaks.

import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs'
import { join, dirname, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createHash } from 'node:crypto'
import { minify } from 'terser'
import JavaScriptObfuscator from 'javascript-obfuscator'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist')

if (process.env.PROTECT === '0') {
  console.log('[protect] PROTECT=0, skipping')
  process.exit(0)
}

const year = new Date().getFullYear()
const buildId = createHash('sha256').update(String(process.env.COMMIT_REF || Date.now())).digest('hex').slice(0, 12)
const banner = (rel) =>
  `/*! (c) ${year} Finesse Media LLC. All rights reserved. finessemedia.pro | Copying, reselling or reverse engineering this code is prohibited. | fm:${buildId}:${createHash('sha256').update(rel).digest('hex').slice(0, 8)} */\n`

const walk = (dir) =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n)
    return statSync(p).isDirectory() ? walk(p) : [p]
  })

const skip = (rel) =>
  rel.endsWith('.min.js') || rel.split(sep).includes('vendor') || /^(admin\/)?assets\//.test(rel.split(sep).join('/')) || rel.split(sep).includes('node_modules')

const obfOptions = {
  compact: true,
  identifierNamesGenerator: 'hexadecimal',
  renameGlobals: false, // files share globals with each other; keep those names
  stringArray: true,
  stringArrayEncoding: ['base64'],
  stringArrayThreshold: 0.75,
  stringArrayRotate: true,
  stringArrayShuffle: true,
  splitStrings: false,
  controlFlowFlattening: true,
  controlFlowFlatteningThreshold: 0.4,
  deadCodeInjection: false, // keeps file size and speed reasonable
  selfDefending: false, // breaks under some browser extensions; not worth the risk
  debugProtection: false,
  numbersToExpressions: true,
  transformObjectKeys: false,
  unicodeEscapeSequence: false,
  target: 'browser',
}

const stats = { obf: 0, min: 0, css: 0, html: 0, failed: [] }

for (const file of walk(root)) {
  const rel = relative(root, file)
  if (skip(rel)) continue
  try {
    if (file.endsWith('.js')) {
      const src = readFileSync(file, 'utf8')
      const isAdmin = rel.split(sep).includes('admin')
      let out
      if (isAdmin) {
        out = JavaScriptObfuscator.obfuscate(src, obfOptions).getObfuscatedCode()
        stats.obf++
      } else {
        const r = await minify(src, { compress: { passes: 2 }, mangle: true, format: { comments: false } })
        out = r.code
        stats.min++
      }
      writeFileSync(file, banner(rel) + out)
    } else if (file.endsWith('.css')) {
      const src = readFileSync(file, 'utf8')
      const out = src
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/\s+/g, ' ')
        .replace(/\s*([{};,>])\s*/g, '$1')
        .replace(/;}/g, '}')
        .trim()
      writeFileSync(file, banner(rel) + out)
      stats.css++
    } else if (file.endsWith('.html')) {
      const src = readFileSync(file, 'utf8')
      // Strip <!-- comments --> outside <script> and <style>
      const parts = src.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>)/i)
      const out = parts.map((p, i) => (i % 2 ? p : p.replace(/<!--(?!\[if)[\s\S]*?-->/g, ''))).join('')
      if (out !== src) { writeFileSync(file, out); stats.html++ }
    }
  } catch (e) {
    stats.failed.push(rel)
    console.warn(`[protect] WARNING: left ${rel} unprotected: ${e.message}`)
  }
}

console.log(`[protect] obfuscated ${stats.obf} admin JS, minified ${stats.min} JS, ${stats.css} CSS, cleaned ${stats.html} HTML (build fm:${buildId})`)
if (stats.failed.length) console.log(`[protect] ${stats.failed.length} file(s) left as-is: ${stats.failed.join(', ')}`)
