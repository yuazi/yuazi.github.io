#!/usr/bin/env node
// Converts every PNG in content/pictures to WebP (at most 1600 px wide), repoints the note links
// and deletes the PNGs. GitHub Pages limits the published site to 1 GB. Run it after adding slides:
//
//   node scripts/images-to-webp.mjs
//
// For password-protected courses, run `node scripts/protected-notes.mjs lock --prune` afterwards.

import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import sharp from "sharp"

const CONTENT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../content")
const list = (dir, ext) =>
  fs
    .readdirSync(path.join(CONTENT, dir), { recursive: true })
    .filter((file) => file.endsWith(ext))
    .map((file) => path.join(dir, file))
const toWebp = (file) => file.replace(/\.png$/, ".webp")
const modified = (file) => fs.statSync(file, { throwIfNoEntry: false })?.mtimeMs ?? 0

async function convert(png) {
  const source = path.join(CONTENT, png)
  const target = toWebp(source)
  if (modified(target) >= modified(source)) return // left over from an interrupted run
  const encode = (options) =>
    sharp(source).resize({ width: 1600, withoutEnlargement: true }).webp(options).toBuffer()
  // Lossy wins on photos, near-lossless on plain text slides.
  const lossy = await encode({ quality: 85 })
  const nearLossless = await encode({ nearLossless: true, quality: 60 })
  fs.writeFileSync(target, lossy.length < nearLossless.length ? lossy : nearLossless)
}

const pngs = list("pictures", ".png")
const queue = [...pngs]
await Promise.all(
  Array.from({ length: 4 }, async () => {
    while (queue.length > 0) await convert(queue.pop())
  }),
)

const converted = new Set(pngs)
const missing = []
for (const note of list(".", ".md")) {
  const file = path.join(CONTENT, note)
  const before = fs.readFileSync(file, "utf8")
  const after = before.replace(/pictures\/[^\]|)"\n]+?\.png/g, (link) =>
    converted.has(link) ? toWebp(link) : link,
  )
  if (after !== before) fs.writeFileSync(file, after)
  for (const [, link] of after.matchAll(/!\[\[(pictures\/[^\]|]+)/g)) {
    if (!fs.existsSync(path.join(CONTENT, link.trim()))) missing.push(`${note}: ${link}`)
  }
}
if (missing.length > 0) {
  console.error(`no PNG was deleted, these links point to nothing:\n  ${missing.join("\n  ")}`)
  process.exit(1)
}

for (const png of pngs) fs.rmSync(path.join(CONTENT, png))
console.log(`converted ${pngs.length} images`)
