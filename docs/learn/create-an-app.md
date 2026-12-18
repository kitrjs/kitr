---
title: Create an app
description: Create tracker with one command, start it and find your way around the folder.
type: tutorial
step: 1
time: 5 min
---

# Create an app

Run this in the folder where you keep your projects:

```sh
npx @kitr/kitr new tracker --kit fullstack
```

It creates a `tracker` folder, installs everything and makes the first git commit. It takes about a minute. Then start it:

```sh
cd tracker
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). You see a page that says **tracker is running**.

## What you just made

`--kit fullstack` picked a **kit**: a starting set of pages, a server and the packages they need, already wired together. This one gives you a website that renders on the server, an API next to it, forms, data loading and Tailwind for styling. Other kits start smaller or bigger; you can [compare them](/docs/kits) later.

These are the files you will touch in this tutorial:

```text
tracker/
├── app/
│   ├── pages/home.tsx      # the page you are looking at
│   ├── routes.ts           # every page of the app, in one list
│   └── document.tsx        # the HTML around every page
├── server/
│   └── routes.ts           # every API endpoint, in one list
└── kitrrc.ts               # which packages and platforms the app uses
```

Everything else is there so these files work. You can read it, and you will never need to edit it to follow along.

## Change something

Open `app/pages/home.tsx` and change the heading:

```tsx
// app/pages/home.tsx
<h1 className="text-3xl font-semibold tracking-tight">Tracker</h1>
```

Save. The browser updates without a reload. Leave `npm run dev` running in its own terminal for the rest of the tutorial.

## Check your work

- [ ] [http://localhost:3000](http://localhost:3000) shows **Tracker**.
- [ ] The terminal running `npm run dev` shows no errors.

Next, [add a page](/learn/add-a-page) for your projects.
