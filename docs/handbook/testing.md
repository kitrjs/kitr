---
title: Test your app
description: Test your API without starting a server, render components with the app around them, and run it all with one command.
type: how-to
---

# Test your app

Every kit comes with [Vitest](https://vitest.dev) set up. Start with the API: the test client calls your server directly, so nothing listens on a port and tests run in parallel.

```ts
// test/projects.test.ts
// @vitest-environment node
import { createTestClient } from '@kitr/testing'
import { describe, expect, it } from 'vitest'
import { server } from '#server/main'

const client = createTestClient(server)

describe('projects', () => {
  it('lists the projects', async () => {
    const res = await client.get<Array<{ name: string }>>('/api/projects')
    expect(res.status).toBe(200)
    expect(res.body.map((project) => project.name)).toContain('Website relaunch')
  })

  it('refuses a one-letter name', async () => {
    const res = await client.post('/api/projects', { name: 'x' })
    expect(res.status).toBe(422)
  })
})
```

```sh
npm test
```

```text
 ✓ test/projects.test.ts (2 tests) 25ms

 Test Files  1 passed (1)
      Tests  2 passed (2)
```

The `// @vitest-environment node` line runs this file outside the simulated browser that component tests use.

## Test a component

`renderWithKitr` renders a component inside everything the app provides: the query cache, the theme, the router.

```tsx
// test/home.test.tsx
import { renderWithKitr } from '@kitr/testing/react'
import { expect, it } from 'vitest'
import { app } from '#app/app'
import HomePage from '#app/pages/home'

it('renders the home page with its heading', async () => {
  await app.boot()
  const page = renderWithKitr(<HomePage />, { app })
  expect(page.getByRole('heading', { level: 1 }).textContent).toBeTruthy()
})
```

The kit wrote this test for you. Query the screen with [Testing Library](https://testing-library.com/docs/queries/about).

## Where each test goes

| To check | Write | Speed |
| --- | --- | --- |
| A rule: a permission, a schema, a calculation | A plain Vitest test of the function | Milliseconds |
| An endpoint: status, validation, the data it returns | `createTestClient(server)` | Milliseconds |
| A component or a page | `renderWithKitr` | Tens of milliseconds |
| A whole flow in a real browser | [Playwright](https://playwright.dev) against `kitr start` | Seconds |

Most of your tests belong in the first two rows.

<details>
<summary>Options: signed-in requests, fake services, CSRF, a test database</summary>

- **Requests as a signed-in user**: [Testing: sign requests in](/packages/testing/guide#sign-requests-in).
- **Replace a service with a fake** (mail, payments): [Testing: fakes](/packages/testing/guide#replace-a-service-with-a-fake).
- **With [Shield](/packages/shield)'s CSRF check on**, send a matching `kitr-csrf` cookie and `x-csrf-token` header with each `post`, or turn `csrf` off in the test environment.
- **A database per test run, and CI**: [Test your app, end to end](/guides/testing).

</details>

## Next steps

- [Testing](/packages/testing/guide): every helper, with examples.
