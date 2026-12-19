---
title: Quick start
description: The commands to create, run, extend and build a kitr app, on one page.
type: reference
---

# Quick start

New to kitr? [Build your first app](/learn) walks through these commands one at a time, in about 25 minutes. This page is the short version.

```sh
kitr new my-app --kit fullstack
```

```sh
cd my-app
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). You need [Node.js 22](https://nodejs.org) or newer.

## Pick a kit

| Kit | You get | Pick it for |
| --- | --- | --- |
| `fullstack` | Server-rendered pages, an API and sign-in in one app | Most web apps. The tutorial uses it. |
| `saas` | `fullstack` plus email verification, password reset, mail and a dashboard | A product with user accounts |
| `app` | A React app with no server | A front end for an API you already have |
| `site` | A prerendered site with a blog and a newsletter form | A marketing site |
| `server` | An API with no React | A backend for other apps |
| `desktop`, `mobile` | `app` plus a desktop window or an iOS and Android app | Apps people install |

[Kits](/docs/kits) lists all twelve with everything each one sets up.

## The commands you will use daily

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs every platform with live reload |
| `npx kitr make:page projects` | Adds a page and lists it in `app/routes.ts` |
| `npx kitr make` | Lists every file kitr can write for you, and where it goes |
| `npx kitr add auth` | Adds a package: installs it, wires it, writes its config |
| `npx kitr typecheck` | Checks the types, after refreshing the generated ones |
| `npx kitr doctor` | Finds wiring problems: a missing config file, a provider that does not resolve |
| `npm run build` | Builds every platform into `dist/` |
| `npx kitr start site` | Runs the production build |

Every command takes flags instead of questions, so the same commands work in CI and for coding agents. [CLI](/docs/cli) lists them all.

## Next steps

- [Build your first app](/learn): pages, data, a form and a deploy, step by step.
- [Project structure](/docs/project-structure): where every file goes.
