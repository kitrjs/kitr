---
title: Ship it
description: Build tracker for production, run it like a server would, and choose where to put it.
type: tutorial
step: 6
time: 5 min
---

# Ship it

Stop `npm run dev` (press <kbd>Ctrl</kbd>+<kbd>C</kbd>), then build:

```sh
npm run build
```

It checks the types, then writes the website to `dist/site`. The API runs from `server/main.ts` as it is, so it has nothing to build.

In production the session cookie must be signed with a secret of your own: kitr refuses to start without one, so a forgotten setting never ships a guessable cookie. Generate one:

```sh
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

Put it in a file named `.env` at the top of the project, which git ignores:

```text
SESSION_SECRET=paste-the-value-here
```

Now run both the way a server would:

```sh
npm run start
```

```text
✔ site: serving dist/site on http://0.0.0.0:3000/
[api] listening on http://0.0.0.0:3001
```

Open [http://localhost:3000/projects](http://localhost:3000/projects) and sign in. It is the same app, now minified and rendered on the server for every request. The account you made in development is gone: users live in memory until you add a database.

## Put it online

On a host you only need the site process: it serves the pages, and hands every `/api/...` request to the server code in the same process. Check it:

```sh
npx kitr start site
curl localhost:3000/api/projects
```

Then pick a host you know:

| Where | What to do |
| --- | --- |
| A Node host (Railway, Render, Fly.io) | Build command `npm run build`, start command `npx kitr start site` |
| A Docker image | Copy the project, run `npm ci && npm run build`, then `CMD ["npx", "kitr", "start", "site"]` |
| Your own server | Run `npx kitr start site` under systemd or pm2, behind a proxy for HTTPS |

On a host, set `SESSION_SECRET` in its environment settings instead of a `.env` file. The host sets `PORT`, and kitr listens on it. [Deploy](/docs/deploy) covers environment variables, migrations and Docker in full.

## What you built

- A page listed in `app/routes.ts`, linked from every page.
- An API endpoint in `server/routes.ts`, served by a controller.
- Data loaded before the page renders, typed from the controller to the component.
- One schema checking a form in the browser and on the server.
- A private page and API, behind a cookie session.

You also used the main kitr idea: one place for each kind of thing, and a command that writes it there.

## Where to go next

- [Control who can do what](/docs/sign-in): roles and permissions on top of sign-in.
- [Save data in a database](/docs/database) instead of memory.
- [Turn it into a desktop or phone app](/docs/desktop-app) from the same code.
