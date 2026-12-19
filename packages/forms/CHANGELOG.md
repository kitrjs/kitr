# @kitr/forms

## 0.10.0

### Patch Changes

- f89d5db: `kitr dev` and `kitr start` read the project's `.env` (values the shell or host set still win), so `SESSION_SECRET` in `.env` is enough to run a production build locally. The kitr server no longer prints a stack trace for expected 4xx errors such as a 401; 5xx errors are still logged with the request id. Forms pre-bundles `zod` in development, so the first visit to a page with a form no longer reloads the browser.
  
  A request whose body was never read, such as a POST refused by the CSRF check, no longer stops a production server: the body is read to the end and dropped instead of being cancelled mid-stream.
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

### Minor Changes

- c7e8330: Initial release: the kitr framework, CLI, component registry and example kits.

### Patch Changes

- Updated dependencies [1206461]
- Updated dependencies [c7e8330]
- Updated dependencies [3edf81d]
  - @kitr/core@0.2.0
