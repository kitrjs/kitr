---
title: Ship a phone app
description: Run your pages as an iPhone and Android app, try it in a simulator and build it for the stores.
type: how-to
---

# Ship a phone app

A phone app in kitr is another **platform**: the same `app/` folder, wrapped by [Capacitor](https://capacitorjs.com/docs) into an iOS and an Android project. Start a new one with the mobile kit:

```sh
npx @kitr/kitr new acme-billing --kit mobile --targets ios,android
cd acme-billing
```

You need Xcode (macOS only) for iOS or Android Studio for Android, set up as [Capacitor's guide](https://capacitorjs.com/docs/getting-started/environment-setup) describes.

**Adding it to an app you have:** `npx kitr add mobile phone`. The app runs on the phone, not next to your server, so it loads data from your deployed API: set `VITE_API_URL` when you build it.

## Name it first

The id is copied into the native projects on the first build, so set it before:

```sh
npx kitr config phone appId com.acme.billing
npx kitr config phone appName "Acme Billing"
```

## Run it in a simulator

```sh
npx kitr build phone
npx kitr dev phone --target ios
```

The simulator loads your pages from your machine and updates as you edit. Use `--target android` for the Android emulator, or `--device <id>` for a phone on a cable. `npx kitr dev site` runs the same app in a desktop browser.

## Build for the stores

```sh
VITE_API_URL=https://api.acme.com/api npx kitr build phone --target ios --open
```

It copies your built pages into `platforms/phone/ios` and opens Xcode. Set signing, the version, icons and the splash screen there, then archive for TestFlight. Android works the same with `--target android` and Android Studio. The native projects are yours: commit them.

Run `npx kitr doctor` before a release. It reports a missing Capacitor package or a native project that is out of date.

<details>
<summary>Options: native navigation, sign-in that survives restarts, share sheet, deep links</summary>

- **Pages that slide in like a native app**, with swipe back: [Router: stack pages](/packages/router/guide#stack-pages-like-a-native-app).
- **Sign-in tokens in the phone's secure storage**, the share sheet and `acme://` links: [Build a phone app](/guides/mobile-app).
- **One project for web, desktop and phone**: [One codebase](/guides/one-codebase).

</details>

## Next steps

- [Build a phone app](/guides/mobile-app): a full app with native navigation, sign-in and tests.
- [Mobile](/packages/mobile/guide): every option of the mobile platform.
