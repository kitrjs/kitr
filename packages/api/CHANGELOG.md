# @kitr/api

## 0.10.0

### Patch Changes

- f89d5db: Routes written as `[Controller, 'method']` now carry the method's output type to the client. The method name was widened to `string`, so every call through such a route was typed `never`.
  
  `createSessionController`'s `signIn` and `signUp` now say they always answer a user, so their client calls fit `sessionAdapter({ signIn })` without a cast.
- Updated dependencies [f89d5db]
  - @kitr/server@0.10.0
  - @kitr/shield@0.10.0
  - @kitr/core@0.10.0

## 0.9.3

### Patch Changes

- @kitr/core@0.9.3
  - @kitr/server@0.9.3
  - @kitr/shield@0.9.3

## 0.9.2

### Patch Changes

- @kitr/core@0.9.2
  - @kitr/server@0.9.2
  - @kitr/shield@0.9.2

## 0.9.1

### Patch Changes

- @kitr/core@0.9.1
  - @kitr/server@0.9.1
  - @kitr/shield@0.9.1

## 0.9.0

### Patch Changes

- Updated dependencies [a69b7b0]
  - @kitr/core@0.9.0
  - @kitr/server@0.9.0
  - @kitr/shield@0.9.0

## 0.8.0

### Patch Changes

- @kitr/core@0.8.0
  - @kitr/server@0.8.0
  - @kitr/shield@0.8.0

## 0.7.0

### Patch Changes

- @kitr/core@0.7.0
  - @kitr/server@0.7.0
  - @kitr/shield@0.7.0

## 0.6.0

### Patch Changes

- @kitr/core@0.6.0
  - @kitr/server@0.6.0
  - @kitr/shield@0.6.0

## 0.5.0

### Patch Changes

- @kitr/core@0.5.0
  - @kitr/server@0.5.0
  - @kitr/shield@0.5.0

## 0.4.0

### Patch Changes

- Updated dependencies [611161f]
  - @kitr/server@0.4.0
  - @kitr/shield@0.4.0
  - @kitr/core@0.4.0

## 0.3.2

### Patch Changes

- Updated dependencies [8904b74]
  - @kitr/core@0.3.2
  - @kitr/server@0.3.2
  - @kitr/shield@0.3.2

## 0.3.1

### Patch Changes

- @kitr/core@0.3.1
  - @kitr/server@0.3.1
  - @kitr/shield@0.3.1

## 0.3.0

### Patch Changes

- @kitr/core@0.3.0
  - @kitr/server@0.3.0
  - @kitr/shield@0.3.0

## 0.2.1

### Patch Changes

- @kitr/core@0.2.1
  - @kitr/server@0.2.1
  - @kitr/shield@0.2.1

## 0.2.0

### Minor Changes

- c7e8330: Initial release: the kitr framework, CLI, component registry and example kits.

### Patch Changes

- Updated dependencies [1206461]
- Updated dependencies [c7e8330]
- Updated dependencies [3edf81d]
  - @kitr/core@0.2.0
  - @kitr/server@0.2.0
  - @kitr/shield@0.2.0
