import { after, before, test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import {
  ACCOUNT_ID,
  BASELINE_ID,
  ORGANIZATION,
  RECENT,
  assertAccount,
  buildPost,
  candidates,
  confirm,
  createClient,
  externalIdFor,
  findExisting,
  readResult,
  run,
} from '../scripts/post-news-to-linkedin.mjs'
import { NEWS } from '../src/data/news.ts'
import { STORIES } from '../src/data/stories.ts'

// Nothing in this file may reach the network. Any code path that falls back to
// the global fetch fails loudly instead of posting to a live company page.
const realFetch = globalThis.fetch
before(() => {
  globalThis.fetch = async () => {
    throw new Error('Real network is blocked in this test file')
  }
})
after(() => {
  globalThis.fetch = realFetch
})

const KEY = 'sk_test_fixture_not_a_real_key'
const TODAY = '2026-12-14'

const GOOD_ACCOUNT = {
  _id: ACCOUNT_ID,
  platform: 'linkedin',
  platformUserId: ORGANIZATION,
  isActive: true,
  needsReconnection: false,
}

const PUBLISHED = {
  post: {
    status: 'published',
    platforms: [
      {
        platform: 'linkedin',
        status: 'published',
        platformPostUrl: 'https://www.linkedin.com/feed/update/urn:li:share:7',
      },
    ],
  },
}

const BASELINE = {
  id: BASELINE_ID,
  date: '2026-12-10',
  title: 'Baseline title',
  summary: 'Baseline summary.',
  category: 'Policy',
  region: 'Global',
  source: 'UN News',
  url: 'https://news.un.org/en/story/2026/12/1168977',
}

function item(id, date, overrides = {}) {
  return {
    id,
    date,
    title: `Title ${id}`,
    summary: `Summary ${id}.`,
    category: 'Policy',
    region: 'Global',
    source: 'UN News',
    url: `https://example.org/${id}`,
    ...overrides,
  }
}

const ALPHA = item('2026-12-11-alpha', '2026-12-11')
const BRAVO = item('2026-12-12-bravo', '2026-12-12')
const CHARLIE = item('2026-12-13-charlie', '2026-12-13')

// A fake Zernio. It records every request and answers from the options given.
// Lookups honour the externalId filter unless ignoreFilter is set.
function fakeZernio(options = {}) {
  const {
    accountsReply = { accounts: [GOOD_ACCOUNT] },
    posts: held = [],
    saves = true,
    lookupReply,
    lookupError,
    ignoreFilter = false,
    postReply = PUBLISHED,
  } = options
  const calls = []
  const posts = [...held]
  const call = async (path, request = {}) => {
    const method = request.method ?? 'GET'
    calls.push({ path, method, body: request.body, idempotencyKey: request.idempotencyKey })
    if (method === 'POST') {
      if (saves) posts.push({ externalId: request.body.externalId, content: request.body.content, ...postReply.post })
      return postReply
    }
    if (path === '/accounts') return accountsReply
    if (lookupError) throw lookupError
    if (lookupReply !== undefined) return lookupReply
    if (ignoreFilter || path === RECENT) return { posts }
    return { posts: posts.filter((p) => path === `/posts?externalId=${encodeURIComponent(p.externalId)}`) }
  }
  return { call, calls }
}

function fakeFetch(status, text) {
  const requests = []
  const fetchFn = async (url, init) => {
    requests.push({ url, init })
    return new Response(text, { status })
  }
  return { fetchFn, requests }
}

// ---- candidates: which items are new ---------------------------------------

test('returns the items after the baseline, oldest first', () => {
  const news = [BASELINE, ALPHA, BRAVO]
  const ids = candidates(news, TODAY).map((n) => n.id)
  assert.deepEqual(ids, ['2026-12-11-alpha', '2026-12-12-bravo'])
})

test('returns nothing when the baseline is the newest item', () => {
  assert.deepEqual(candidates([BASELINE], '2026-12-23'), [])
})

test('leaves out items that sit before the baseline in the list', () => {
  const old = item('2026-12-09-old', '2026-12-09')
  const ids = candidates([old, BASELINE, ALPHA], TODAY).map((n) => n.id)
  assert.deepEqual(ids, ['2026-12-11-alpha'])
})

test('throws when the baseline is missing rather than guessing what is new', () => {
  assert.throws(() => candidates([ALPHA], '2026-12-23'), /Baseline item .* is not in news\.ts/)
})

test('throws on an empty news list', () => {
  assert.throws(() => candidates([], '2026-12-23'), /is not in news\.ts/)
})

test('includes an item exactly 10 days old', () => {
  const edge = item('2026-12-13-edge', '2026-12-13')
  const ids = candidates([BASELINE, edge], '2026-12-23').map((n) => n.id)
  assert.deepEqual(ids, ['2026-12-13-edge'])
})

test('leaves out an item 11 days old', () => {
  const stale = item('2026-12-12-stale', '2026-12-12')
  assert.deepEqual(candidates([BASELINE, stale], '2026-12-23'), [])
})

test('leaves out an item dated after today', () => {
  const future = item('2026-12-24-future', '2026-12-24')
  assert.deepEqual(candidates([BASELINE, future], '2026-12-23'), [])
})

test('includes an item dated today', () => {
  const today = item('2026-12-23-today', '2026-12-23')
  const ids = candidates([BASELINE, today], '2026-12-23').map((n) => n.id)
  assert.deepEqual(ids, ['2026-12-23-today'])
})

test('does not change the news list it is given', () => {
  const news = [BASELINE, ALPHA, BRAVO]
  const before = structuredClone(news)
  candidates(news, '2026-12-23')
  assert.deepEqual(news, before)
})

// ---- buildPost: the text that goes to LinkedIn -----------------------------

test('builds the post text from title, summary, why line, source and hashtags in order', () => {
  const story = ['Intro line.', 'Why it matters to us: test line.']
  const post = buildPost(item('2026-12-11-alpha', '2026-12-11', { title: 'Title A', summary: 'Summary A.' }), story)
  assert.equal(
    post.content,
    'Title A\n\nSummary A.\n\nWhy it matters to us: test line.\n\nSource: UN News. Links in the first comment.\n\n#WaterSecurity #SafeWater',
  )
})

test('puts the newsroom link and the original source link in the first comment', () => {
  const post = buildPost(item('2026-12-11-alpha', '2026-12-11', { url: 'https://example.org/a' }))
  assert.equal(
    post.platforms[0].platformSpecificData.firstComment,
    'Full story in the HYDRGEL newsroom: https://hydrgel.com/news\nOriginal source, UN News: https://example.org/a',
  )
})

test('sets the externalId and targets the HYDRGEL LinkedIn account', () => {
  const post = buildPost(ALPHA)
  assert.equal(post.externalId, 'hydrgel-news-2026-12-11-alpha')
  assert.equal(externalIdFor(ALPHA), 'hydrgel-news-2026-12-11-alpha')
  assert.deepEqual(post.platforms, [
    {
      platform: 'linkedin',
      accountId: ACCOUNT_ID,
      platformSpecificData: { firstComment: post.platforms[0].platformSpecificData.firstComment },
    },
  ])
  assert.equal(post.publishNow, true)
})

test('leaves out the why line when the story has none', () => {
  const post = buildPost(item('2026-12-11-alpha', '2026-12-11', { title: 'Title A', summary: 'Summary A.' }), ['Only a body paragraph.'])
  assert.equal(post.content, 'Title A\n\nSummary A.\n\nSource: UN News. Links in the first comment.\n\n#WaterSecurity #SafeWater')
})

test('builds the post when no story exists for the item', () => {
  const post = buildPost(item('2026-12-11-alpha', '2026-12-11', { title: 'Title A', summary: 'Summary A.' }))
  assert.equal(post.content, 'Title A\n\nSummary A.\n\nSource: UN News. Links in the first comment.\n\n#WaterSecurity #SafeWater')
})

test('accepts content of exactly 3000 characters', () => {
  const overrides = { title: 'Title', summary: 'x'.repeat(2920) }
  const post = buildPost(item('2026-12-11-alpha', '2026-12-11', overrides))
  assert.equal(post.content.length, 3000)
})

test('rejects content one character over the 3000 limit', () => {
  const overrides = { title: 'Title', summary: 'x'.repeat(2921) }
  assert.throws(() => buildPost(item('2026-12-11-alpha', '2026-12-11', overrides)), /post is 3001 characters, the limit is 3000/)
})

test('rejects a summary that contains mention markup', () => {
  const overrides = { summary: 'Ask @[Jane Doe](urn:li:person:1) to comment.' }
  assert.throws(() => buildPost(item('2026-12-11-alpha', '2026-12-11', overrides)), /mention markup/)
})

test('rejects mention markup in the source name', () => {
  const overrides = { source: 'UN @[News]' }
  assert.throws(() => buildPost(item('2026-12-11-alpha', '2026-12-11', overrides)), /mention markup/)
})

test('does not treat a lone @ as mention markup', () => {
  const overrides = { summary: 'Write to info@hydrgel.com for details.' }
  assert.doesNotThrow(() => buildPost(item('2026-12-11-alpha', '2026-12-11', overrides)))
})

test('keeps unicode and emoji exactly as written', () => {
  const title = 'Eau potable 💧 — “sûr” 水'
  const post = buildPost(item('2026-12-11-alpha', '2026-12-11', { title }))
  assert.ok(post.content.startsWith(`${title}\n\n`))
})

test('does not change the item or the story it is given', () => {
  const news = item('2026-12-11-alpha', '2026-12-11')
  const story = ['Why it matters to us: test line.']
  const beforeItem = structuredClone(news)
  const beforeStory = structuredClone(story)
  buildPost(news, story)
  assert.deepEqual(news, beforeItem)
  assert.deepEqual(story, beforeStory)
})

// ---- createClient: the HTTP boundary ----------------------------------------

test('sends the API key as a bearer token and a fixed User-Agent', async () => {
  const { fetchFn, requests } = fakeFetch(200, '{"accounts":[]}')
  const call = createClient(KEY, fetchFn)
  await call('/accounts')
  assert.equal(requests[0].url, 'https://zernio.com/api/v1/accounts')
  assert.equal(requests[0].init.headers.Authorization, `Bearer ${KEY}`)
  assert.equal(requests[0].init.headers['User-Agent'], 'hydrgel-newsroom/1.0')
})

test('sends the Idempotency-Key header when one is given', async () => {
  const { fetchFn, requests } = fakeFetch(200, '{"post":{}}')
  const call = createClient(KEY, fetchFn)
  await call('/posts', { method: 'POST', body: {}, idempotencyKey: 'hydrgel-news-x' })
  assert.equal(requests[0].init.headers['Idempotency-Key'], 'hydrgel-news-x')
})

test('sends no Idempotency-Key header on a plain GET', async () => {
  const { fetchFn, requests } = fakeFetch(200, '{"accounts":[]}')
  const call = createClient(KEY, fetchFn)
  await call('/accounts')
  assert.equal(requests[0].init.headers['Idempotency-Key'], undefined)
})

test('sends the body as JSON with a JSON content type', async () => {
  const { fetchFn, requests } = fakeFetch(200, '{"post":{}}')
  const call = createClient(KEY, fetchFn)
  await call('/posts', { method: 'POST', body: { a: 1 } })
  assert.equal(requests[0].init.method, 'POST')
  assert.equal(requests[0].init.body, '{"a":1}')
  assert.equal(requests[0].init.headers['Content-Type'], 'application/json')
})

test('returns the parsed body for a 2xx response', async () => {
  const { fetchFn } = fakeFetch(200, '{"post":{"status":"scheduled"}}')
  const call = createClient(KEY, fetchFn)
  assert.deepEqual(await call('/posts', { method: 'POST', body: {} }), { post: { status: 'scheduled' } })
})

test('throws with the status and Zernio error text on a non-2xx response', async () => {
  const { fetchFn } = fakeFetch(500, '{"error":"Rate limited"}')
  const call = createClient(KEY, fetchFn)
  await assert.rejects(call('/accounts'), { message: 'Zernio GET /accounts: HTTP 500 Rate limited', status: 500 })
})

test('uses the message field when the error field is absent', async () => {
  const { fetchFn } = fakeFetch(429, '{"message":"Quota exceeded"}')
  const call = createClient(KEY, fetchFn)
  await assert.rejects(call('/posts', { method: 'POST', body: {} }), { message: 'Zernio POST /posts: HTTP 429 Quota exceeded' })
})

test('says there was no readable reason when a non-2xx body is not JSON', async () => {
  const { fetchFn } = fakeFetch(502, 'Bad Gateway')
  const call = createClient(KEY, fetchFn)
  await assert.rejects(call('/accounts'), { message: 'Zernio GET /accounts: HTTP 502 (no readable reason)' })
})

test('throws on a 2xx response whose body is not JSON', async () => {
  const { fetchFn } = fakeFetch(200, 'not json')
  const call = createClient(KEY, fetchFn)
  await assert.rejects(call('/posts', { method: 'POST', body: {} }), { message: 'Zernio POST /posts: HTTP 200 (no readable reason)' })
})

test('drops the query string from the path in error messages', async () => {
  const { fetchFn } = fakeFetch(404, '{}')
  const call = createClient(KEY, fetchFn)
  await assert.rejects(call('/posts?externalId=hydrgel-news-x'), { message: 'Zernio GET /posts: HTTP 404 (no readable reason)' })
})

test('passes a network failure through unchanged', async () => {
  const call = createClient(KEY, async () => {
    throw new TypeError('fetch failed')
  })
  await assert.rejects(call('/accounts'), { message: 'fetch failed' })
})

// ---- assertAccount: the right page, and a connection that works -------------

test('accepts the active HYDRGEL LinkedIn account', async () => {
  const zernio = fakeZernio()
  await assert.doesNotReject(assertAccount(zernio.call))
})

test('stops when the key does not reach the HYDRGEL account', async () => {
  const zernio = fakeZernio({ accountsReply: { accounts: [] } })
  await assert.rejects(assertAccount(zernio.call), { message: 'This Zernio key does not reach the HYDRGEL LinkedIn account.' })
})

test('stops when the account list is missing', async () => {
  const zernio = fakeZernio({ accountsReply: {} })
  await assert.rejects(assertAccount(zernio.call), { message: 'This Zernio key does not reach the HYDRGEL LinkedIn account.' })
})

test('stops when the account now points at another organisation', async () => {
  const other = { ...GOOD_ACCOUNT, platformUserId: 'urn:li:organization:1' }
  const zernio = fakeZernio({ accountsReply: { accounts: [other] } })
  await assert.rejects(assertAccount(zernio.call), { message: 'The Zernio account no longer points at the HYDRGEL company page.' })
})

test('stops when the account is not a LinkedIn account', async () => {
  const other = { ...GOOD_ACCOUNT, platform: 'instagram' }
  const zernio = fakeZernio({ accountsReply: { accounts: [other] } })
  await assert.rejects(assertAccount(zernio.call), { message: 'The Zernio account no longer points at the HYDRGEL company page.' })
})

test('stops when the connection is inactive', async () => {
  const other = { ...GOOD_ACCOUNT, isActive: false }
  const zernio = fakeZernio({ accountsReply: { accounts: [other] } })
  await assert.rejects(assertAccount(zernio.call), { message: 'The HYDRGEL LinkedIn connection has expired. Reconnect it in Zernio.' })
})

test('stops when the connection needs reconnection', async () => {
  const other = { ...GOOD_ACCOUNT, needsReconnection: true }
  const zernio = fakeZernio({ accountsReply: { accounts: [other] } })
  await assert.rejects(assertAccount(zernio.call), { message: 'The HYDRGEL LinkedIn connection has expired. Reconnect it in Zernio.' })
})

// ---- findExisting: what Zernio already holds ---------------------------------

test('returns null when Zernio holds nothing under the externalId', async () => {
  const zernio = fakeZernio()
  assert.equal(await findExisting(zernio.call, 'hydrgel-news-2026-12-11-alpha'), null)
})

test('queries Zernio with the externalId as a filter', async () => {
  const zernio = fakeZernio()
  await findExisting(zernio.call, 'hydrgel-news-2026-12-11-alpha')
  assert.equal(zernio.calls[0].path, '/posts?externalId=hydrgel-news-2026-12-11-alpha')
})

test('returns a cancelled match rather than null', async () => {
  const cancelled = { externalId: 'hydrgel-news-2026-12-11-alpha', status: 'cancelled' }
  const zernio = fakeZernio({ posts: [cancelled] })
  assert.deepEqual(await findExisting(zernio.call, 'hydrgel-news-2026-12-11-alpha'), cancelled)
})

test('prefers a live match over a failed one with the same externalId', async () => {
  const failed = { externalId: 'hydrgel-news-2026-12-11-alpha', status: 'failed' }
  const live = { externalId: 'hydrgel-news-2026-12-11-alpha', status: 'published' }
  const zernio = fakeZernio({ posts: [failed, live] })
  assert.deepEqual(await findExisting(zernio.call, 'hydrgel-news-2026-12-11-alpha'), live)
})

test('throws when the lookup returns no post list', async () => {
  const zernio = fakeZernio({ lookupReply: {} })
  await assert.rejects(findExisting(zernio.call, 'hydrgel-news-2026-12-11-alpha'), { message: 'Zernio returned no post list. Refusing to post without it.' })
})

test('throws when the lookup ignores the externalId filter', async () => {
  const other = { externalId: 'hydrgel-news-2026-12-01-other', status: 'published' }
  const zernio = fakeZernio({ posts: [other], ignoreFilter: true })
  await assert.rejects(findExisting(zernio.call, 'hydrgel-news-2026-12-11-alpha'), { message: 'Zernio ignored the externalId filter. Refusing to post without it.' })
})

// ---- run: the whole posting flow ----------------------------------------------

test('posts one new item and reports the LinkedIn address', async () => {
  const logs = []
  const zernio = fakeZernio()
  const result = await run({ news: [BASELINE, ALPHA], stories: {}, today: TODAY, publish: true, call: zernio.call, log: (m) => logs.push(m) })
  assert.deepEqual(result, { posted: ['hydrgel-news-2026-12-11-alpha'], waiting: 1 })
  assert.deepEqual(logs, ['Posted hydrgel-news-2026-12-11-alpha: https://www.linkedin.com/feed/update/urn:li:share:7'])
})

test('the POST for an item carries its externalId and the hour as the Idempotency-Key', async () => {
  const zernio = fakeZernio()
  await run({ news: [BASELINE, ALPHA], stories: {}, today: TODAY, publish: true, call: zernio.call, log: () => {}, hour: '2026-12-14T09' })
  const post = zernio.calls.find((c) => c.method === 'POST')
  assert.equal(post.idempotencyKey, 'hydrgel-news-2026-12-11-alpha-2026-12-14T09')
})

test('posts at most two items per run, oldest first, and says how many wait', async () => {
  const logs = []
  const zernio = fakeZernio()
  const result = await run({ news: [BASELINE, ALPHA, BRAVO, CHARLIE], stories: {}, today: TODAY, publish: true, call: zernio.call, log: (m) => logs.push(m) })
  assert.deepEqual(result, { posted: ['hydrgel-news-2026-12-11-alpha', 'hydrgel-news-2026-12-12-bravo'], waiting: 3 })
  assert.equal(logs[2], '::warning::1 more item(s) wait. Run the workflow again with "publish" ticked.')
})

test('an item already in Zernio does not use up the two-post cap', async () => {
  const existing = { externalId: 'hydrgel-news-2026-12-11-alpha', status: 'published' }
  const zernio = fakeZernio({ posts: [existing] })
  const result = await run({ news: [BASELINE, ALPHA, BRAVO, CHARLIE], stories: {}, today: TODAY, publish: true, call: zernio.call, log: () => {} })
  assert.deepEqual(result.posted, ['hydrgel-news-2026-12-12-bravo', 'hydrgel-news-2026-12-13-charlie'])
})

test('does not post an item Zernio holds as a draft', async () => {
  const logs = []
  const zernio = fakeZernio({ posts: [{ externalId: 'hydrgel-news-2026-12-11-alpha', status: 'draft' }] })
  const result = await run({ news: [BASELINE, ALPHA], stories: {}, today: TODAY, publish: true, call: zernio.call, log: (m) => logs.push(m) })
  assert.deepEqual(result, { posted: [], waiting: 0 })
  assert.equal(zernio.calls.filter((c) => c.method === 'POST').length, 0)
  assert.deepEqual(logs, ['Already in Zernio (draft): hydrgel-news-2026-12-11-alpha'])
})

test('does not post an item Zernio holds as scheduled', async () => {
  const zernio = fakeZernio({ posts: [{ externalId: 'hydrgel-news-2026-12-11-alpha', status: 'scheduled' }] })
  const result = await run({ news: [BASELINE, ALPHA], stories: {}, today: TODAY, publish: true, call: zernio.call, log: () => {} })
  assert.deepEqual(result, { posted: [], waiting: 0 })
  assert.equal(zernio.calls.filter((c) => c.method === 'POST').length, 0)
})

test('does not post an item Zernio holds as cancelled', async () => {
  const zernio = fakeZernio({ posts: [{ externalId: 'hydrgel-news-2026-12-11-alpha', status: 'cancelled' }] })
  const result = await run({ news: [BASELINE, ALPHA], stories: {}, today: TODAY, publish: true, call: zernio.call, log: () => {} })
  assert.deepEqual(result, { posted: [], waiting: 0 })
  assert.equal(zernio.calls.filter((c) => c.method === 'POST').length, 0)
})

test('stops before posting anything when a failed copy is already in Zernio', async () => {
  const zernio = fakeZernio({ posts: [{ externalId: 'hydrgel-news-2026-12-11-alpha', status: 'failed' }] })
  await assert.rejects(
    run({ news: [BASELINE, ALPHA, BRAVO], stories: {}, today: TODAY, publish: true, call: zernio.call, log: () => {} }),
    { message: 'hydrgel-news-2026-12-11-alpha failed in Zernio earlier. Retry it there, or delete it there and run this again.' },
  )
  assert.equal(zernio.calls.filter((c) => c.method === 'POST').length, 0)
})

test('does not post when the lookup fails', async () => {
  const zernio = fakeZernio({ lookupError: new Error('Zernio down') })
  await assert.rejects(run({ news: [BASELINE, ALPHA], stories: {}, today: TODAY, publish: true, call: zernio.call, log: () => {} }), /Zernio down/)
  assert.equal(zernio.calls.filter((c) => c.method === 'POST').length, 0)
})

test('does not post when the lookup returns no post list', async () => {
  const zernio = fakeZernio({ lookupReply: {} })
  await assert.rejects(run({ news: [BASELINE, ALPHA], stories: {}, today: TODAY, publish: true, call: zernio.call, log: () => {} }), /no post list/)
  assert.equal(zernio.calls.filter((c) => c.method === 'POST').length, 0)
})

test('does not post when the lookup ignores the externalId filter', async () => {
  const other = { externalId: 'hydrgel-news-2026-12-01-other', status: 'published' }
  const zernio = fakeZernio({ posts: [other], ignoreFilter: true })
  await assert.rejects(run({ news: [BASELINE, ALPHA], stories: {}, today: TODAY, publish: true, call: zernio.call, log: () => {} }), /ignored the externalId filter/)
  assert.equal(zernio.calls.filter((c) => c.method === 'POST').length, 0)
})

test('does not post when the key reaches the wrong account', async () => {
  const other = { ...GOOD_ACCOUNT, platformUserId: 'urn:li:organization:1' }
  const zernio = fakeZernio({ accountsReply: { accounts: [other] } })
  await assert.rejects(run({ news: [BASELINE, ALPHA], stories: {}, today: TODAY, publish: true, call: zernio.call, log: () => {} }), /no longer points at the HYDRGEL company page/)
  assert.equal(zernio.calls.filter((c) => c.method === 'POST').length, 0)
})

test('dry run sends no POST and prints the post', async () => {
  const logs = []
  const zernio = fakeZernio()
  const result = await run({ news: [BASELINE, ALPHA], stories: {}, today: TODAY, publish: false, call: zernio.call, log: (m) => logs.push(m) })
  assert.deepEqual(result, { posted: [], waiting: 1 })
  assert.equal(zernio.calls.filter((c) => c.method === 'POST').length, 0)
  assert.match(logs[0], /--- DRY RUN hydrgel-news-2026-12-11-alpha ---/)
})

test('dry run without a client sends nothing and posts nothing', async () => {
  const result = await run({ news: [BASELINE, ALPHA], stories: {}, today: TODAY, publish: false, call: null, log: () => {} })
  assert.deepEqual(result, { posted: [], waiting: 1 })
})

test('publish without a client throws', async () => {
  await assert.rejects(run({ news: [BASELINE, ALPHA], stories: {}, today: TODAY, publish: true, call: null, log: () => {} }), {
    message: 'ZERNIO_API_KEY is not set.',
  })
})

test('stops before sending anything when one item has mention markup', async () => {
  const bad = item('2026-12-12-bravo', '2026-12-12', { summary: 'Ask @[Jane Doe](urn:li:person:1).' })
  const zernio = fakeZernio()
  await assert.rejects(run({ news: [BASELINE, ALPHA, bad], stories: {}, today: TODAY, publish: true, call: zernio.call, log: () => {} }), /mention markup/)
  assert.equal(zernio.calls.length, 0)
})

test('stops before sending anything when one item is over 3000 characters', async () => {
  const long = item('2026-12-12-bravo', '2026-12-12', { title: 'Title', summary: 'x'.repeat(2921) })
  const zernio = fakeZernio()
  await assert.rejects(run({ news: [BASELINE, ALPHA, long], stories: {}, today: TODAY, publish: true, call: zernio.call, log: () => {} }), /3001 characters/)
  assert.equal(zernio.calls.length, 0)
})

test('a 2xx POST whose LinkedIn entry failed is reported as a failure', async () => {
  const failed = {
    post: {
      status: 'failed',
      platforms: [{ platform: 'linkedin', status: 'failed', errorMessage: 'Token expired' }],
    },
  }
  const zernio = fakeZernio({ postReply: failed })
  await assert.rejects(run({ news: [BASELINE, ALPHA, BRAVO], stories: {}, today: TODAY, publish: true, call: zernio.call, log: () => {} }), {
    message: 'LinkedIn did not accept the post: failed Token expired',
  })
  // The run stops after the failed post, so the second item is never sent.
  assert.equal(zernio.calls.filter((c) => c.method === 'POST').length, 1)
})

test('a 2xx POST with an unreadable body stops the run', async () => {
  const fetchFn = async (url) => {
    if (url.endsWith('/accounts')) return new Response(JSON.stringify({ accounts: [GOOD_ACCOUNT] }), { status: 200 })
    if (url.includes('/posts?')) return new Response(JSON.stringify({ posts: [] }), { status: 200 })
    return new Response('not json', { status: 200 })
  }
  await assert.rejects(
    run({ news: [BASELINE, ALPHA], stories: {}, today: TODAY, publish: true, call: createClient(KEY, fetchFn), log: () => {} }),
    { message: 'Zernio POST /posts: HTTP 200 (no readable reason)' },
  )
})

test('does nothing and sends nothing when no item is new', async () => {
  const logs = []
  const zernio = fakeZernio()
  const result = await run({ news: [BASELINE], stories: {}, today: TODAY, publish: true, call: zernio.call, log: (m) => logs.push(m) })
  assert.deepEqual(result, { posted: [], waiting: 0 })
  assert.deepEqual(logs, ['No new newsroom items to post.'])
  assert.equal(zernio.calls.length, 0)
})

// ---- secrets: the key never appears in an error message ----------------------

test('an error from a rejected request does not contain the API key', async () => {
  const { fetchFn } = fakeFetch(401, '{"error":"Unauthorized"}')
  const call = createClient(KEY, fetchFn)
  await assert.rejects(call('/accounts'), { message: 'Zernio GET /accounts: HTTP 401 Unauthorized' })
})

test('an error from a run that stops on a 401 does not contain the API key', async () => {
  const { fetchFn } = fakeFetch(401, '{"error":"Unauthorized"}')
  const call = createClient(KEY, fetchFn)
  await assert.rejects(run({ news: [BASELINE, ALPHA], stories: {}, today: TODAY, publish: true, call, log: () => {} }), (err) => {
    assert.equal(err.message.includes(KEY), false)
    return true
  })
})

test('redacts the API key when Zernio echoes it in an error', async () => {
  const { fetchFn } = fakeFetch(401, `{"error":"Invalid key ${KEY}"}`)
  const call = createClient(KEY, fetchFn)
  await assert.rejects(call('/accounts'), (err) => {
    assert.equal(err.message.includes(KEY), false)
    return true
  })
})

// ---- publish without a client, when nothing is new ---------------------------

test('publish without a client throws even when nothing is new', async () => {
  await assert.rejects(run({ news: [BASELINE], stories: {}, today: TODAY, publish: true, call: null, log: () => {} }), {
    message: 'ZERNIO_API_KEY is not set.',
  })
})

// ---- baseline order: list position, not date ----------------------------------

test('posts a story that was added late, with a date before the baseline', () => {
  const backdated = item('2026-12-08-backdated', '2026-12-08')
  assert.deepEqual(candidates([BASELINE, backdated], '2026-12-12'), [backdated])
})

// ---- corrected items, unfinished posts and untrusted text --------------------

const publishRun = (zernio, news, extra = {}) =>
  run({ news, stories: {}, today: TODAY, publish: true, call: zernio.call, log: () => {}, wait: async () => {}, ...extra })

test('a corrected date does not post the same story again', async () => {
  const zernio = fakeZernio()
  await publishRun(zernio, [BASELINE, ALPHA])
  const moved = { ...ALPHA, id: '2026-12-12-alpha', date: '2026-12-12' }
  assert.deepEqual((await publishRun(zernio, [BASELINE, moved])).posted, [])
  // Control: a different title is a different story.
  assert.equal((await publishRun(zernio, [BASELINE, { ...moved, title: 'Other' }])).posted.length, 1)
})

test('the title check asks for the newest posts of the HYDRGEL page', () => {
  assert.match(RECENT, /sortBy=created-desc/)
  assert.ok(RECENT.includes(ACCOUNT_ID))
})

test('a post that never becomes published fails the run', async () => {
  const zernio = fakeZernio({ postReply: { post: { status: 'publishing', platforms: [{ platform: 'linkedin', status: 'publishing' }] } } })
  await assert.rejects(publishRun(zernio, [BASELINE, ALPHA]), /is not published. Zernio says: publishing/)
})

test('a replayed answer for a deleted post fails the run', async () => {
  await assert.rejects(publishRun(fakeZernio({ saves: false }), [BASELINE, ALPHA]), /Zernio says: not found/)
})

test('confirm waits for a slow post, and stops at once when it fails', async () => {
  const reply = (status) => ({ posts: [{ externalId: 'x', status, platforms: [{ platform: 'linkedin', status, platformPostUrl: 'https://l/1' }] }] })
  const slow = ['pending', 'publishing', 'published'].map(reply)
  assert.equal(await confirm(async () => slow.shift(), 'x', { wait: async () => {} }), 'https://l/1')
  const bad = ['pending', 'failed', 'published'].map(reply)
  await assert.rejects(confirm(async () => bad.shift(), 'x', { wait: async () => {} }), /did not accept/)
  assert.equal(bad.length, 1)
})

test('refuses items with a wrong shape or an extra link', () => {
  assert.doesNotThrow(() => buildPost(ALPHA))
  for (const wrong of [
    { url: 'http://example.org/a' }, { url: 'javascript:alert(1)' }, { url: 'https://a.org/ https://b.org' }, { url: null },
    { summary: 'Read https://evil.example now.' }, { summary: 'Go to www.evil.example' }, { title: ['x'] }, { summary: '' },
    { id: '2026-12-11-Bad Id' }, { date: 'today' },
  ]) assert.throws(() => buildPost({ ...ALPHA, ...wrong }), JSON.stringify(wrong))
})

test('says which item is too old', async () => {
  const logs = []
  await publishRun(fakeZernio(), [BASELINE, item('2026-12-01-old', '2026-12-01')], { log: (m) => logs.push(m) })
  assert.match(logs[0], /older than 10 days.*2026-12-01-old/)
})

// ---- the key never meets code that an agent can write -------------------------

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8').replaceAll('\r\n', '\n')

test('the script that holds the key does not import the news', () => {
  assert.doesNotMatch(read('scripts/post-news-to-linkedin.mjs'), /import[^\n]*src\//)
})

test('the workflow pins this version of the script, and gives the key to one step only', () => {
  const workflow = read('.github/workflows/linkedin-news.yml')
  const hash = createHash('sha256').update(read('scripts/post-news-to-linkedin.mjs')).digest('hex')
  assert.ok(workflow.includes(hash), `Put this hash in linkedin-news.yml: ${hash}`)
  assert.equal(workflow.split('secrets.').length, 2)
  assert.ok(workflow.indexOf('secrets.') > workflow.indexOf('  post:'))
})

// ---- the real newsroom -------------------------------------------------------

test('finds the baseline in the real newsroom', () => {
  assert.doesNotThrow(() => candidates(NEWS, '2026-12-23'))
})

test('builds the baseline item from the real newsroom with its title, summary and why line', () => {
  const real = NEWS.find((n) => n.id === BASELINE_ID)
  const post = buildPost(real, STORIES[BASELINE_ID])
  assert.ok(post.content.startsWith(`${real.title}\n\n${real.summary}\n\nWhy it matters to us: `))
  assert.equal(post.externalId, `hydrgel-news-${BASELINE_ID}`)
  assert.equal(
    post.platforms[0].platformSpecificData.firstComment,
    `Full story in the HYDRGEL newsroom: https://hydrgel.com/news\nOriginal source, ${real.source}: ${real.url}`,
  )
})

test('builds a post for every real newsroom item without throwing', () => {
  const posts = NEWS.map((n) => buildPost(n, STORIES[n.id]))
  assert.equal(posts.length, NEWS.length)
})

test('the preview for the approver shows every recent item, not only the first two', async () => {
  const logs = []
  await run({ news: [BASELINE, ALPHA, BRAVO, CHARLIE], stories: {}, today: TODAY, publish: false, call: null, log: (m) => logs.push(m) })
  assert.equal(logs.filter((m) => m.includes('--- DRY RUN')).length, 3)
})
