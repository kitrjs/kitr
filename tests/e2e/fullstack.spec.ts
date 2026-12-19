import { expect, request, test } from '@playwright/test'
import { watchForErrors } from './utils'

test.describe('server rendering', () => {
  test('the HTML is rendered on the server', async ({ baseURL }) => {
    const res = await fetch(`${baseURL}/`)
    expect(res.status).toBe(200)
    expect(res.headers.get('content-type')).toMatch(/text\/html/)
    const html = await res.text()
    expect(html).toMatch(/<h1[^>]*>fullstack is running<\/h1>/)
    expect(html).toMatch(/<link[^>]+stylesheet/)
  })

  test('works with JavaScript disabled', async ({ browser, baseURL }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, baseURL })
    const page = await context.newPage()
    await page.goto('/about')
    await expect(page.locator('main')).toHaveText('About')
    await context.close()
  })

  test('hydrates: server HTML becomes interactive without errors', async ({ page }) => {
    const errors = watchForErrors(page)
    await page.goto('/e2e/counter')
    const button = page.getByRole('button', { name: /clicked/ })
    await expect(button).toHaveText('clicked 0')
    await expect(async () => {
      await button.click()
      await expect(button).not.toHaveText('clicked 0', { timeout: 500 })
    }).toPass()
    expect(errors.filter((e) => !/favicon/.test(e))).toEqual([])
  })

  test('unknown pages render the not-found component with a 404', async ({ baseURL }) => {
    const res = await fetch(`${baseURL}/nope/nothing`)
    expect(res.status).toBe(404)
    expect(await res.text()).toMatch(/not found/i)
  })
})

test.describe('per-request isolation', () => {
  test('per-user query data never leaks between concurrent SSR requests', async ({ baseURL }) => {
    const users = Array.from({ length: 12 }, (_, i) => `user${i}`)
    const pages = await Promise.all(
      users.map((who) =>
        fetch(`${baseURL}/e2e/me`, { headers: { cookie: `who=${who}` } }).then((r) => r.text()),
      ),
    )
    pages.forEach((html, i) => {
      expect(html).toMatch(new RegExp(`user:(<!-- -->)?${users[i]}<`))
      for (const other of users) if (other !== users[i]) expect(html).not.toContain(`${other}<`)
    })
    // And sequentially: the second visitor must not get the first one's cached data.
    const anon = await (await fetch(`${baseURL}/e2e/me`)).text()
    expect(anon).toMatch(/user:(<!-- -->)?anonymous</)
  })
})

test.describe('api', () => {
  test('health and JSON errors go through the kitr server', async ({ baseURL }) => {
    const api = await request.newContext({ baseURL })
    const health = await api.get('/api/health')
    expect(health.status()).toBe(200)
    expect(await health.json()).toMatchObject({ ok: true })
    const missing = await api.get('/api/does-not-exist')
    expect(missing.status()).toBe(404)
    expect(await missing.json()).toMatchObject({ code: 'NOT_FOUND' })
    await api.dispose()
  })
})

test.describe('websockets', () => {
  test('a browser subscription receives events emitted from an API route', async ({
    page,
    baseURL,
  }) => {
    await page.goto('/e2e/socket')
    await expect(page.getByTestId('status')).toHaveText('open')
    // The subscription is confirmed asynchronously; retry the emit until it lands.
    await expect(async () => {
      await fetch(`${baseURL}/api/e2e/emit`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ room: 'e2e', text: 'hello from the server' }),
      })
      await expect(page.getByText('hello from the server').first()).toBeVisible({ timeout: 500 })
    }).toPass({ timeout: 10_000 })
    // Another room's events don't arrive.
    await fetch(`${baseURL}/api/e2e/emit`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ room: 'other', text: 'not for you' }),
    })
    await page.waitForTimeout(300)
    await expect(page.getByText('not for you')).toHaveCount(0)
  })
})

test.describe('a mutation', () => {
  test('a note created through the form is stored by the API and read back after a reload', async ({
    page,
    baseURL,
  }) => {
    const errors = watchForErrors(page)
    const text = `note ${Date.now()}`
    await page.goto('/e2e/notes')
    await expect(page.getByRole('heading', { name: 'Notes' })).toBeVisible()
    // Until the page hydrates the form is plain HTML; the page marks the form once it is interactive.
    await expect(page.locator('form[data-ready="true"]')).toBeVisible()
    await page.getByLabel('Note').fill(text)
    await page.getByRole('button', { name: 'Add note' }).click()
    await expect(page.getByRole('listitem').filter({ hasText: text })).toBeVisible()
    await expect(page.getByLabel('Note')).toHaveValue('')

    // The record lives on the server, not in the page: the API lists it ...
    const stored = (await (await fetch(`${baseURL}/api/e2e/notes`)).json()) as {
      notes: { id: number; text: string }[]
    }
    expect(stored.notes.map((n) => n.text)).toContain(text)

    // ... and a reload renders it on the server, in the HTML, before any script runs.
    await page.reload()
    await expect(page.getByRole('listitem').filter({ hasText: text })).toHaveCount(1)
    const html = await (await fetch(`${baseURL}/e2e/notes`)).text()
    expect(html).toContain(text)
    expect(errors.filter((e) => !/favicon/.test(e))).toEqual([])
  })

  test('the API rejects an empty note and the page shows the reason', async ({ page, baseURL }) => {
    const api = await request.newContext({ baseURL })
    const res = await api.post('/api/e2e/notes', { data: { text: '   ' } })
    expect(res.status()).toBe(422)
    expect(await res.json()).toMatchObject({ code: 'INVALID' })
    const created = await api.post('/api/e2e/notes', { data: { text: 'from the api' } })
    expect(created.status()).toBe(201)
    await api.dispose()

    await page.goto('/e2e/notes')
    await expect(page.getByRole('listitem').filter({ hasText: 'from the api' })).toBeVisible()
    await expect(page.locator('form[data-ready="true"]')).toBeVisible()
    await page.getByLabel('Note').fill('   ')
    await page.getByRole('button', { name: 'Add note' }).click()
    await expect(page.getByRole('alert')).toHaveText('text is required')
  })
})

test.describe('actions', () => {
  test('a query loads on the server, a mutation updates the list, errors reach the form', async ({
    page,
    baseURL,
  }) => {
    const errors = watchForErrors(page)
    await page.goto('/e2e/tasks')
    await expect(page.locator('form[data-ready="true"]')).toBeVisible()

    const title = `task ${Date.now()}`
    await page.getByLabel('Task').fill(title)
    await page.getByRole('button', { name: 'Add task' }).click()
    // The mutation's `invalidate` effect refetches the list.
    await expect(page.getByRole('listitem').filter({ hasText: title })).toBeVisible()

    await page.getByLabel('Task').fill('x')
    await page.getByRole('button', { name: 'Add task' }).click()
    await expect(page.getByRole('alert')).toContainText('two letters or more')
    await page.getByLabel('Task').fill('forbidden')
    await page.getByRole('button', { name: 'Add task' }).click()
    await expect(page.getByRole('alert')).toContainText('That title is not allowed')

    // The server stores it: a reload renders the list in the HTML, before any script runs.
    const html = await (await fetch(`${baseURL}/e2e/tasks`)).text()
    expect(html).toContain(title)
    expect(errors.filter((e) => !/favicon|status of (403|422)/.test(e))).toEqual([])
  })

  test('handler code and what only it imports stay out of the browser bundle', async ({
    page,
    baseURL,
  }) => {
    const scripts: string[] = []
    page.on('response', async (res) => {
      if (res.request().resourceType() === 'script') scripts.push(await res.text())
    })
    await page.goto('/e2e/tasks')
    await expect(page.locator('form[data-ready="true"]')).toBeVisible()
    expect(scripts.length).toBeGreaterThan(0)
    for (const script of scripts) {
      expect(script).not.toContain('e2e-server-only-marker')
      expect(script).not.toContain('That title is not allowed')
    }
    expect(baseURL).toBeTruthy()
  })
})

test.describe('sign-in', () => {
  test('the kit page creates an account, and the session cookie signs later requests in', async ({
    page,
  }) => {
    const errors = watchForErrors(page)
    const email = `e2e-${Date.now()}@example.com`
    await page.goto('/sign-in')
    await page.getByRole('button', { name: 'Create one' }).click()
    await page.getByLabel('Email').fill(email)
    await page.getByLabel('Password').fill('a-long-password')
    await page.getByRole('button', { name: 'Create account' }).click()
    await expect(page).toHaveURL(/\/$/)
    // The browser holds the HttpOnly session cookie and sends it with the page's own requests.
    const session = await page.evaluate(() => fetch('/api/auth/session').then((r) => r.json()))
    expect(session).toMatchObject({ user: { email } })
    expect(errors.filter((e) => !/favicon/.test(e))).toEqual([])
  })

  test('writes without the CSRF token are refused', async ({ baseURL }) => {
    const api = await request.newContext({ baseURL })
    const res = await api.post('/api/auth/sign-in', {
      data: { email: 'nobody@example.com', password: 'whatever-123' },
    })
    expect(res.status()).toBe(403)
    await api.dispose()
  })
})
