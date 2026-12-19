---
title: Deploy
description: Build for production, set environment variables and run the app on a Node host, in Docker or on a static host.
type: how-to
---

# Deploy

```sh
npm run build
npx kitr start site
```

`kitr build` builds every platform in `kitrrc.ts` into `dist/`. For a `fullstack` app, `kitr start site` then runs one process that serves the pages and answers every `/api/...` request. That one command is what your host runs.

## Pick a host

| Host | Build command | Start command |
| --- | --- | --- |
| Railway, Render, Fly.io, Google Cloud Run | `npm run build` | `npx kitr start site` |
| Docker | In the Dockerfile below | `npx kitr start site` |
| A Linux server | `npm run build` | `npx kitr start site`, under systemd or pm2, behind a proxy for HTTPS |
| Cloudflare Pages, Netlify (static and SPA sites only) | `npm run build` | None: upload `dist/site/client` |

The host sets `PORT` and kitr listens on it. Point its health check at `/api/health`.

## Set environment variables

Declare every variable in `app/env.ts`, so a missing one stops the start with a clear message instead of failing on the first request:

```ts
// app/env.ts
import { createEnv, env as e } from '@kitr/kitr/env'

export const env = createEnv({
  public: {
    VITE_APP_NAME: e.string({ default: 'Tracker' }),
  },
  server: {
    DATABASE_URL: e.url(),
  },
})
```

```text
Error: [kitr/env] Invalid environment variables:
  DATABASE_URL: required
```

| Kind | Read | Set it in |
| --- | --- | --- |
| `VITE_` variables | When you build, and copied into the browser's JavaScript | The build step's environment |
| Every other variable | When the server starts | The host's dashboard or the container |

> [!WARNING]
> Anyone can read a `VITE_` variable. Never put a secret, such as an API key or a database password, behind that prefix.

## Ship a Docker image

```dockerfile
# Dockerfile
FROM node:22-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
ENV NODE_ENV=production
EXPOSE 3000
CMD ["npx", "kitr", "start", "site"]
```

Add `node_modules`, `dist` and `.env` to `.dockerignore`, so local files never end up in the image.

## Before the first deploy

- Run `npx kitr doctor --strict`. It fails on anything that would break at run time, such as a missing config file or dependency.
- Run database migrations in the host's release step, before the new version starts. See [Save data in a database](/docs/database).
- Apps with [sign-in](/docs/sign-in), which the `fullstack` and `saas` kits include, need `SESSION_SECRET`: kitr refuses to start without it.

<details>
<summary>Options: static sites, a separate API server, Cloudflare Workers, several instances</summary>

| You want | See |
| --- | --- |
| A static site on any file host, with nginx or Netlify redirects | [Deploy to production: static sites](/guides/deploy#deploy-a-static-site) |
| The API on its own server | [Deploy to production: the API on its own](/guides/deploy#run-the-api-on-its-own) |
| The API on Cloudflare Workers | [Deploy to production: Workers](/guides/deploy#deploy-the-api-to-cloudflare-workers) |
| More than one instance | [Scale out](/guides/scale-out) |

</details>

## Next steps

- [Deploy to production](/guides/deploy): every option in full, with a multi-stage Dockerfile.
- [Platforms](/docs/platforms): what each platform builds and how it starts.
