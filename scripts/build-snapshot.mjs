// Builds src/data/snapshot.json from WordPress post listings (wp/v2 shape)
// saved in a folder. Usage: node scripts/build-snapshot.mjs <folder-with-posts-*.json>
// Read only: nothing is written to the website.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dir = process.argv[2]
if (!dir) throw new Error('Pass the folder that holds posts-*.json')
const raw = fs.readdirSync(dir).filter((f) => /^posts-.*\.json$/.test(f)).flatMap((f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')).data)
const server = await createServer({ root, server: { middlewareMode: true }, logLevel: 'error' })
try {
  const { fromWpV2, mergeStories } = await server.ssrLoadModule('/src/lib/content.ts')
  const stories = mergeStories([], raw.map(fromWpV2))
  const out = { generatedAt: new Date().toISOString(), source: 'thebrunchmanifesto.blog, category jet-set-bay-area', stories }
  fs.writeFileSync(path.join(root, 'src/data/snapshot.json'), JSON.stringify(out, null, 1) + '\n')
  console.log('stories', stories.length)
} finally { await server.close() }
