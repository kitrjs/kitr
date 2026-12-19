---
'@kitr/cli': patch
'@kitr/server': patch
'@kitr/forms': patch
---

`kitr dev` and `kitr start` read the project's `.env` (values the shell or host set still win), so `SESSION_SECRET` in `.env` is enough to run a production build locally. The kitr server no longer prints a stack trace for expected 4xx errors such as a 401; 5xx errors are still logged with the request id. Forms pre-bundles `zod` in development, so the first visit to a page with a form no longer reloads the browser.

A request whose body was never read, such as a POST refused by the CSRF check, no longer stops a production server: the body is read to the end and dropped instead of being cancelled mid-stream.
