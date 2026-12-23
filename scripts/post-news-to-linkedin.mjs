/**
 * Posts new newsroom items to the HYDRGEL LinkedIn page through Zernio.
 *
 * Run by .github/workflows/linkedin-news.yml after a push that changes
 * src/data/news.ts. Without PUBLISH=true it is a dry run: it prints the posts
 * and sends nothing. To try it here:
 *
 *   node scripts/export-news.mjs news.json
 *   node scripts/post-news-to-linkedin.mjs news.json
 *
 * It holds the key, so it reads the news as JSON and must never import from
 * src/. The workflow checks the hash of this file: update it there after a change.
 *
 * The text is taken word for word from the site (title, summary and the
 * "Why it matters to us" paragraph). Nothing is generated here, so LinkedIn
 * can never carry a claim that the newsroom does not.
 *
 * Zernio is the only record of what was posted: every post carries the news
 * id as its `externalId`, and we look that up before we send. There is no
 * state file to lose, so a re-run is always safe.
 *
 * This repo is public and so are its Action logs. Never print the key or a
 * raw account response.
 */
import { readFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'

const API = 'https://zernio.com/api/v1'
const TIMEOUT_MS = 90_000

/** The HYDRGEL company page. Other brands use Zernio too, so both must match. */
export const ACCOUNT_ID = '6b2254a8471ad084a354cf52'
export const ORGANIZATION = 'urn:li:organization:104210317'

/** Items up to and including this one existed before LinkedIn posting began. */
export const BASELINE_ID = '2026-12-10-un-water-conference-closes-abu-dhabi'

/** Older news is not posted, for example after a long outage. */
export const MAX_AGE_DAYS = 10
/** A bad bulk edit of news.ts must not flood the page. */
export const MAX_POSTS_PER_RUN = 2
const LINKEDIN_LIMIT = 3000

const WHY = 'Why it matters to us:'

export const externalIdFor = (item) => `hydrgel-news-${item.id}`

/**
 * News items that are new enough to post, in list order. New items are appended,
 * so the position decides what is new: a story found two days late still counts.
 */
export function candidates(news, today) {
  const baseline = news.findIndex((n) => n.id === BASELINE_ID)
  if (baseline === -1) {
    throw new Error(`Baseline item ${BASELINE_ID} is not in news.ts. Refusing to guess what is new.`)
  }
  const oldest = new Date(Date.parse(today) - MAX_AGE_DAYS * 86_400_000).toISOString().slice(0, 10)
  return news.slice(baseline + 1).filter((n) => n.date >= oldest && n.date <= today)
}

/** The news comes from an agent that reads the open web, so its shape is not trusted. */
export function assertItem(item) {
  for (const field of ['id', 'date', 'title', 'summary', 'source', 'url']) {
    if (typeof item[field] !== 'string' || !item[field].trim()) throw new Error(`${item.id}: ${field} is not text`)
  }
  if (!/^\d{4}-\d{2}-\d{2}-[a-z0-9-]+$/.test(item.id)) throw new Error('A news id has the wrong form.')
  if (!/^\d{4}-\d{2}-\d{2}$/.test(item.date)) throw new Error(`${item.id}: the date has the wrong form`)
  if (!URL.canParse(item.url) || new URL(item.url).protocol !== 'https:' || /\s/.test(item.url)) {
    throw new Error(`${item.id}: the source address is not a https address`)
  }
}

export function buildPost(item, story = []) {
  assertItem(item)
  const why = story.find((p) => p.startsWith(WHY))
  const content = [
    item.title,
    item.summary,
    why,
    `Source: ${item.source}. Links in the first comment.`,
    '#WaterSecurity #SafeWater',
  ]
    .filter(Boolean)
    .join('\n\n')

  const firstComment = [
    'Full story in the HYDRGEL newsroom: https://hydrgel.com/news',
    `Original source, ${item.source}: ${item.url}`,
  ].join('\n')

  // The only links are the two in the first comment.
  if (/https?:|www\./i.test(content)) throw new Error(`${item.id}: the text contains a link`)
  // Zernio turns @[...] into a real LinkedIn mention. News text must not tag anyone.
  if (`${content}${firstComment}`.includes('@[')) {
    throw new Error(`${item.id}: text contains mention markup "@["`)
  }
  if (content.length > LINKEDIN_LIMIT) {
    throw new Error(`${item.id}: post is ${content.length} characters, the limit is ${LINKEDIN_LIMIT}`)
  }

  return {
    content,
    externalId: externalIdFor(item),
    platforms: [
      { platform: 'linkedin', accountId: ACCOUNT_ID, platformSpecificData: { firstComment } },
    ],
    publishNow: true,
  }
}

export function createClient(apiKey, fetchFn = fetch) {
  return async function call(path, { method = 'GET', body, idempotencyKey } = {}) {
    const res = await fetchFn(`${API}${path}`, {
      method,
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'User-Agent': 'hydrgel-newsroom/1.0',
        ...(body ? { 'Content-Type': 'application/json' } : {}),
        ...(idempotencyKey ? { 'Idempotency-Key': idempotencyKey } : {}),
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
    })
    const data = await res.json().catch(() => null)
    if (!res.ok || data === null) {
      const text = typeof data?.error === 'string' ? data.error : data?.message
      // The log is public, so the key must not come back in an error message.
      const reason = typeof text === 'string' ? text.replaceAll(apiKey, '[key]') : undefined
      throw Object.assign(
        new Error(`Zernio ${method} ${path.split('?')[0]}: HTTP ${res.status} ${reason ?? '(no readable reason)'}`),
        { status: res.status },
      )
    }
    return data
  }
}

/** Stops unless the key reaches the HYDRGEL page and that page can be posted to. */
export async function assertAccount(call) {
  const { accounts } = await call('/accounts')
  const account = accounts?.find((a) => a._id === ACCOUNT_ID)
  if (!account) throw new Error('This Zernio key does not reach the HYDRGEL LinkedIn account.')
  if (account.platform !== 'linkedin' || account.platformUserId !== ORGANIZATION) {
    throw new Error('The Zernio account no longer points at the HYDRGEL company page.')
  }
  if (!account.isActive || account.needsReconnection) {
    throw new Error('The HYDRGEL LinkedIn connection has expired. Reconnect it in Zernio.')
  }
}

const FAILED = ['failed', 'partial']

export async function findExisting(call, externalId) {
  const { posts } = await call(`/posts?externalId=${encodeURIComponent(externalId)}`)
  if (!Array.isArray(posts)) throw new Error('Zernio returned no post list. Refusing to post without it.')
  // Checked here too: if the filter were ever ignored, every post would look like a match.
  const matches = posts.filter((p) => p.externalId === externalId)
  if (matches.length === 0 && posts.length > 0) {
    throw new Error('Zernio ignored the externalId filter. Refusing to post without it.')
  }
  return matches.find((p) => !FAILED.includes(p.status)) ?? matches[0] ?? null
}

/**
 * First lines of the news posts among the newest posts in Zernio. A corrected date or slug gives
 * an item a new id, and this stops it from going out a second time.
 */
// The default order is by scheduled time, which puts the whole social queue first.
export const RECENT = `/posts?accountId=${ACCOUNT_ID}&sortBy=created-desc&limit=100`

export async function recentTitles(call) {
  const { posts } = await call(RECENT)
  if (!Array.isArray(posts)) throw new Error('Zernio returned no post list. Refusing to post without it.')
  return new Set(
    posts
      .filter((p) => p.externalId?.startsWith('hydrgel-news-') && !FAILED.includes(p.status))
      .map((p) => (p.content ?? '').split('\n')[0]),
  )
}

/**
 * Waits until Zernio itself lists the post as published. This also catches a
 * replayed answer for a post that was deleted.
 */
export async function confirm(call, externalId, { tries = 12, wait = () => new Promise((r) => setTimeout(r, 10_000)) } = {}) {
  let status = 'not found'
  for (let i = 0; i < tries; i++) {
    if (i > 0) await wait()
    const post = await findExisting(call, externalId)
    if (post) readResult(post)
    status = post?.platforms?.find((p) => p.platform === 'linkedin')?.status ?? post?.status ?? 'not found'
    if (status === 'published') return readResult(post)
  }
  throw new Error(`${externalId} is not published. Zernio says: ${status}. Look in Zernio before you run this again.`)
}

/** Returns the LinkedIn address, or throws if the post did not go out. */
export function readResult(post) {
  const entry = post?.platforms?.find((p) => p.platform === 'linkedin')
  const status = entry?.status ?? post?.status
  if (status === 'published') return entry?.platformPostUrl ?? 'published (no address returned)'
  if (['pending', 'processing', 'uploading', 'publishing', 'scheduled'].includes(status)) {
    return `accepted, status ${status}`
  }
  throw new Error(`LinkedIn did not accept the post: ${status ?? 'unknown status'} ${entry?.errorMessage ?? ''}`.trim())
}

export async function run({
  news, stories, today, publish, call, log = console.log, wait, hour = new Date().toISOString().slice(0, 13),
}) {
  // Checked first: a missing secret must fail the run even on a day with no news.
  if (publish && !call) throw new Error('ZERNIO_API_KEY is not set.')

  const fresh = candidates(news, today)
  for (const item of news.slice(news.findIndex((n) => n.id === BASELINE_ID) + 1)) {
    if (!fresh.includes(item)) log(`Not posted, older than ${MAX_AGE_DAYS} days or dated later than today: ${item.id}`)
  }
  if (fresh.length === 0) {
    log('No new newsroom items to post.')
    return { posted: [], waiting: 0 }
  }
  // Build every post first, so a bad item stops the run before anything is sent.
  const posts = fresh.map((item) => buildPost(item, stories[item.id]))

  if (call) await assertAccount(call)

  const titles = call ? await recentTitles(call) : new Set()
  const waiting = []
  for (const post of posts) {
    const existing = call ? await findExisting(call, post.externalId) : null
    if (!existing && titles.has(post.content.split('\n')[0])) log(`Same title is in Zernio already: ${post.externalId}`)
    else if (!existing) waiting.push(post)
    else if (FAILED.includes(existing.status)) {
      throw new Error(
        `${post.externalId} failed in Zernio earlier. Retry it there, or delete it there and run this again.`,
      )
    } else log(`Already in Zernio (${existing.status}): ${post.externalId}`)
  }

  const posted = []
  // Without the key we cannot see what was posted, so the preview shows every recent item.
  const batch = call ? MAX_POSTS_PER_RUN : waiting.length
  for (const post of waiting.slice(0, batch)) {
    if (!publish) {
      const { firstComment } = post.platforms[0].platformSpecificData
      log(`\n--- DRY RUN ${post.externalId} ---\n${post.content}\n\n[first comment]\n${firstComment}\n`)
      continue
    }
    const { post: result } = await call('/posts', {
      method: 'POST',
      body: post,
      // The hour lets a deleted post be sent again. Zernio replays an old key for 24 hours.
      idempotencyKey: `${post.externalId}-${hour}`,
    })
    readResult(result)
    log(`Posted ${post.externalId}: ${await confirm(call, post.externalId, { wait })}`)
    posted.push(post.externalId)
  }

  const left = Math.max(0, waiting.length - batch)
  if (left) log(`::warning::${left} more item(s) wait. Run the workflow again with "publish" ticked.`)
  return { posted, waiting: waiting.length }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const key = process.env.ZERNIO_API_KEY?.trim()
  try {
    const { news, stories } = JSON.parse(await readFile(process.argv[2] ?? 'news.json', 'utf8'))
    await run({
      news,
      stories,
      today: new Date().toISOString().slice(0, 10),
      publish: process.env.PUBLISH === 'true',
      call: key ? createClient(key) : null,
    })
  } catch (err) {
    console.error(`LinkedIn posting stopped: ${err.message}`)
    process.exitCode = 1
  }
}
