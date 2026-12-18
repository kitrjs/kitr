---
title: Styling and themes
description: Style with Tailwind classes that follow the theme, change the brand colours, and add a dark mode switch.
type: how-to
---

# Styling and themes

Style with [Tailwind](https://tailwindcss.com/docs) classes. Use the theme's colour names (`bg-background`, `text-muted-foreground`, `bg-primary`) instead of fixed ones, and light and dark mode work without a single `dark:` class:

```tsx
// app/components/status-badge.tsx
export function StatusBadge({ status }: { status: 'active' | 'archived' }) {
  return (
    <span className="inline-flex rounded-md border border-border bg-muted px-2 py-0.5 text-xs text-muted-foreground">
      {status}
    </span>
  )
}
```

## The colours you have

| Class | Use it for |
| --- | --- |
| `bg-background`, `text-foreground` | The page and its text |
| `bg-muted`, `text-muted-foreground` | Quiet surfaces and secondary text |
| `bg-primary`, `text-primary-foreground` | Main buttons and links |
| `bg-destructive`, `text-destructive-foreground` | Delete buttons and errors |
| `border-border`, `ring-ring` | Borders and focus rings |
| `rounded-sm`, `rounded-md`, `rounded-lg` | Corners |

Tailwind's own palette (`bg-sky-500`) still works for one-off colours, such as a chart.

## Change the brand colour

Every colour is a CSS variable in `app/styles/tokens.css`. Change it once and every component follows:

```css
/* app/styles/tokens.css */
:root {
  --kitr-color-primary: oklch(60% 0.12 190);
  --kitr-color-ring: oklch(60% 0.12 190);
}
[data-theme="dark"] {
  --kitr-color-primary: oklch(72% 0.11 190);
  --kitr-color-ring: oklch(72% 0.11 190);
}
```

## Add a dark mode switch

The kit already wrote one in `app/components/ui/theme-toggle.tsx`. Put it in your layout:

```tsx
// app/document.tsx
import { ThemeToggle } from '#components/ui/theme-toggle'

<nav style={{ display: 'flex', gap: 12, padding: 12 }}>
  <Link to="/">Home</Link>
  <ThemeToggle />
</nav>
```

The choice is saved and follows the system setting until someone picks. A small script in the page head applies it before the first paint, so the page never flashes the wrong theme.

## Add ready-made components

```sh
npx kitr ui add dialog
```

It copies the component into `app/components/ui/`, where it is yours to change. Any [shadcn](https://ui.shadcn.com)-compatible component works. Merge class names with `cn()` so a `className` prop can override the defaults.

<details>
<summary>Options: your own tokens, variants, CSS Modules</summary>

- **Your own colours and sizes** as Tailwind classes: [Tailwind: add your own colours](/packages/tailwind/guide#add-your-own-colors-and-sizes).
- **Variants** (`<Button variant="ghost">`): [Tailwind: build variants with cva](/packages/tailwind/guide#build-variants-with-cva).
- **Animate the theme change**: [Theme: animate it](/packages/theme/guide#animate-the-theme-change).
- **No Tailwind**: [Theme: CSS Modules](/packages/theme/guide#style-with-css-modules).

</details>

## Next steps

- [Theme](/packages/theme/guide) and [Tailwind](/packages/tailwind/guide): every styling task.
