/**
 * Writes the newsroom as plain JSON, for post-news-to-linkedin.mjs.
 *
 *   node scripts/export-news.mjs news.json
 *
 * news.ts and stories.ts are code, and an agent that reads untrusted web pages
 * writes them. This step runs that code, so it must never have a secret.
 */
import { writeFile } from 'node:fs/promises'
import { NEWS } from '../src/data/news.ts'
import { STORIES } from '../src/data/stories.ts'

const file = process.argv[2]
if (!file) throw new Error('Usage: node scripts/export-news.mjs <file.json>')
await writeFile(file, JSON.stringify({ news: NEWS, stories: STORIES }))
