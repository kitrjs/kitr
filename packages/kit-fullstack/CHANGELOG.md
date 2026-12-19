# @kitr/kit-fullstack

## 0.10.0

### Minor Changes

- f89d5db: The fullstack kit signs people in out of the box: cookie sessions, shield's CSRF check, and a sign-in page that also creates accounts. `kitr new` now applies the edits a package makes to the server entry and app/server.ts once the platforms have written them, so the session wraps server rendering and the API client carries the visitor's cookie, and a reload keeps you signed in. `kitr add` writes its edited files again after installing, so a running `kitr dev` reloads them instead of stopping on a missing module.

### Patch Changes

- @kitr/core@0.10.0

## 0.9.3

### Patch Changes

- @kitr/core@0.9.3

## 0.9.2

### Patch Changes

- @kitr/core@0.9.2

## 0.9.1

### Patch Changes

- @kitr/core@0.9.1

## 0.9.0

### Patch Changes

- Updated dependencies [a69b7b0]
  - @kitr/core@0.9.0

## 0.8.0

### Patch Changes

- @kitr/core@0.8.0

## 0.7.0

### Patch Changes

- ff8f972: A kit's `kitr` block can carry a `kit` object: who the kit is for, three to five highlights, the preset's base kit, where its example output lives, the file to read first and the commands to run. `kitr package:check` validates it and `KitrKitInfo` types it. Every official kit now describes itself this way, and its homepage is its page on kitr.dev/kits.
- @kitr/core@0.7.0

## 0.6.0

### Patch Changes

- @kitr/core@0.6.0

## 0.5.0

### Patch Changes

- @kitr/core@0.5.0

## 0.4.0

### Patch Changes

- @kitr/core@0.4.0

## 0.3.2

### Patch Changes

- Updated dependencies [8904b74]
  - @kitr/core@0.3.2

## 0.3.1

### Patch Changes

- @kitr/core@0.3.1

## 0.3.0

### Patch Changes

- @kitr/core@0.3.0

## 0.2.1

### Patch Changes

- @kitr/core@0.2.1

## 0.2.0

### Patch Changes

- Updated dependencies [1206461]
- Updated dependencies [c7e8330]
- Updated dependencies [3edf81d]
  - @kitr/core@0.2.0
