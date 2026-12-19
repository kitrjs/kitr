# @kitr/auth

## 0.10.0

### Patch Changes

- f89d5db: The fullstack kit signs people in out of the box: cookie sessions, shield's CSRF check, and a sign-in page that also creates accounts. `kitr new` now applies the edits a package makes to the server entry and app/server.ts once the platforms have written them, so the session wraps server rendering and the API client carries the visitor's cookie, and a reload keeps you signed in. `kitr add` writes its edited files again after installing, so a running `kitr dev` reloads them instead of stopping on a missing module.
- f89d5db: Routes written as `[Controller, 'method']` now carry the method's output type to the client. The method name was widened to `string`, so every call through such a route was typed `never`.
  
  `createSessionController`'s `signIn` and `signUp` now say they always answer a user, so their client calls fit `sessionAdapter({ signIn })` without a cast.
- Updated dependencies [f89d5db]
- Updated dependencies [f89d5db]
  - @kitr/api@0.10.0
  - @kitr/server@0.10.0
  - @kitr/core@0.10.0
  - @kitr/http@0.10.0
  - @kitr/react@0.10.0

## 0.9.3

### Patch Changes

- @kitr/api@0.9.3
  - @kitr/core@0.9.3
  - @kitr/http@0.9.3
  - @kitr/react@0.9.3
  - @kitr/server@0.9.3

## 0.9.2

### Patch Changes

- @kitr/api@0.9.2
  - @kitr/core@0.9.2
  - @kitr/http@0.9.2
  - @kitr/react@0.9.2
  - @kitr/server@0.9.2

## 0.9.1

### Patch Changes

- @kitr/api@0.9.1
  - @kitr/core@0.9.1
  - @kitr/http@0.9.1
  - @kitr/react@0.9.1
  - @kitr/server@0.9.1

## 0.9.0

### Patch Changes

- Updated dependencies [a69b7b0]
  - @kitr/core@0.9.0
  - @kitr/server@0.9.0
  - @kitr/api@0.9.0
  - @kitr/http@0.9.0
  - @kitr/react@0.9.0

## 0.8.0

### Patch Changes

- @kitr/api@0.8.0
  - @kitr/core@0.8.0
  - @kitr/http@0.8.0
  - @kitr/react@0.8.0
  - @kitr/server@0.8.0

## 0.7.0

### Patch Changes

- @kitr/api@0.7.0
  - @kitr/core@0.7.0
  - @kitr/http@0.7.0
  - @kitr/react@0.7.0
  - @kitr/server@0.7.0

## 0.6.0

### Patch Changes

- @kitr/api@0.6.0
  - @kitr/core@0.6.0
  - @kitr/http@0.6.0
  - @kitr/react@0.6.0
  - @kitr/server@0.6.0

## 0.5.0

### Patch Changes

- @kitr/api@0.5.0
  - @kitr/core@0.5.0
  - @kitr/http@0.5.0
  - @kitr/react@0.5.0
  - @kitr/server@0.5.0

## 0.4.0

### Patch Changes

- Updated dependencies [611161f]
  - @kitr/server@0.4.0
  - @kitr/api@0.4.0
  - @kitr/core@0.4.0
  - @kitr/http@0.4.0
  - @kitr/react@0.4.0

## 0.3.2

### Patch Changes

- Updated dependencies [8904b74]
  - @kitr/core@0.3.2
  - @kitr/api@0.3.2
  - @kitr/http@0.3.2
  - @kitr/react@0.3.2
  - @kitr/server@0.3.2

## 0.3.1

### Patch Changes

- @kitr/api@0.3.1
  - @kitr/core@0.3.1
  - @kitr/http@0.3.1
  - @kitr/react@0.3.1
  - @kitr/server@0.3.1

## 0.3.0

### Patch Changes

- @kitr/api@0.3.0
  - @kitr/core@0.3.0
  - @kitr/http@0.3.0
  - @kitr/react@0.3.0
  - @kitr/server@0.3.0

## 0.2.1

### Patch Changes

- @kitr/api@0.2.1
  - @kitr/core@0.2.1
  - @kitr/http@0.2.1
  - @kitr/react@0.2.1
  - @kitr/server@0.2.1

## 0.2.0

### Minor Changes

- c7e8330: Initial release: the kitr framework, CLI, component registry and example kits.

### Patch Changes

- 1206461: Devtools rebuilt: a bottom sheet on phones and a dock on desktops, light and dark themes, a draggable trigger with a long-press menu, a command palette, a three-finger gesture and a URL flag. The hub gains channels, counts, marks and burst collapse; `@kitr/devtools/ui` is a shared kit for contributed panels; `@kitr/http` logs every request and adds a Network panel; the other panels are rewritten on the kit.
- 3edf81d: Smaller browser bundles. A package can mark its provider `provider: { client: false }` and `@kitr/vite` leaves it out of the browser's provider list (cache, jobs, shield and uploads do); the devtools panels of every provider are dropped from production builds that do not ship `@kitr/devtools`. `kitr dev` names the generated type files it wrote with paths relative to the project.
- Updated dependencies [1206461]
- Updated dependencies [c7e8330]
- Updated dependencies [3edf81d]
  - @kitr/core@0.2.0
  - @kitr/http@0.2.0
  - @kitr/api@0.2.0
  - @kitr/react@0.2.0
  - @kitr/server@0.2.0
