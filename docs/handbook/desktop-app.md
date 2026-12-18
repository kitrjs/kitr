---
title: Ship a desktop app
description: Run your pages in a Windows, macOS and Linux app, call the operating system through typed commands, and build installers.
type: how-to
---

# Ship a desktop app

A desktop app in kitr is a second **platform**: the same `app/` folder, built into an [Electron](https://www.electronjs.org/docs/latest) window. Start a new one with the desktop kit:

```sh
npx @kitr/kitr new acme-desk --kit desktop
cd acme-desk
npx kitr dev app
```

A window opens with your app in it. Edits reload in place. `npx kitr dev site` runs the same pages in a browser.

**Adding it to an app you have:** `npx kitr add desktop app`. The window has no server of its own, so it loads data from your deployed API: set `VITE_API_URL` when you build it.

## What the kit adds

```ts
// kitrrc.ts
platforms: {
  site: web({ mode: 'spa' }),
  app: desktop(),
},
```

| File | What it is |
| --- | --- |
| `platforms/app/ipc.ts` | The commands the window can call, and the events it can receive |
| `platforms/app/main.ts` | Opens the window, runs the commands, owns the menu |
| `platforms/app/electron-builder.yml` | The installers: `.exe` on Windows, `.dmg` on macOS, AppImage on Linux |
| `app/ipc.ts` | The typed client your pages use to call those commands |

Your pages never import `electron`. Anything they need from the operating system, such as a save dialog, goes through a command declared in `ipc.ts`, so the window stays sandboxed.

## Name the window

```sh
npx kitr config app title "Acme Billing"
npx kitr config app appId com.acme.billing
```

## Build the installers

```sh
VITE_API_URL=https://api.acme.com/api npx kitr build app
```

```text
✔ app: installers are in dist/app/release
```

It builds for the system it runs on, so build each operating system on its own CI runner. Unsigned apps trigger warnings on macOS and Windows: set `CSC_LINK` and `CSC_KEY_PASSWORD` in CI to sign.

<details>
<summary>Options: Tauri instead of Electron, menus, native dialogs</summary>

- **A smaller download** (a few megabytes instead of about a hundred): use [Tauri](/packages/tauri). Pages stay the same; the native side moves to Rust. `npx kitr platforms remove app`, then `npx kitr add tauri app`.
- **Menus, shortcuts and save dialogs**, step by step: [Build a desktop app](/guides/desktop-app).
- **Notarization and every packaging option**: [Desktop](/packages/desktop/guide).

</details>

## Next steps

- [Build a desktop app](/guides/desktop-app): a full app with a menu, native dialogs and tests.
- [Ship a phone app](/docs/phone-app): the same pages on iOS and Android.
