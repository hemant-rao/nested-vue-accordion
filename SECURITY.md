# Security policy

`nested-vue-accordion` is a presentation component: it renders item data as
text, never as HTML, and has no runtime dependencies beyond Vue 3.5+.

## Supported versions

| Version | Supported |
|---|---|
| 2.x | Yes |
| 1.x | Security fixes only |

## Reporting a vulnerability

Please **do not open a public issue** for a security problem.

Use GitHub's private vulnerability reporting:

<https://github.com/hemant-rao/nested-vue-accordion/security/advisories/new>

Include:

- affected version (`npm ls nested-vue-accordion`)
- Vue version, and whether the app is SSR or client-only
- what you expected vs what happened
- reproduction steps, or a minimal item array that triggers it
- impact assessment, if you have one

Reports are acknowledged on a best-effort basis. A fix and disclosure timeline
will be agreed with the reporter.

## What the component guards against

Item data is routinely user-generated or fetched from an API, so it is treated
as untrusted:

| Vector | Handling |
|---|---|
| **HTML injection** | Titles, descriptions, badges, meta and counts render as text. There is no `v-html` anywhere in the component. |
| **`javascript:` / `data:` links** | `safeLink()` allows only `http:`, `https:`, `mailto:`, `tel:`, relative paths, protocol-relative URLs and hashes. Control characters are rejected. |
| **External link tabnabbing** | External links get `rel="noopener noreferrer"` alongside `target="_blank"`. |
| **Unsafe images** | `isSafeImage()` allows `http(s)`, protocol-relative, relative, `blob:` and `data:image/*` only. Other schemes are never rendered as `<img>`. |
| **CSS injection via items** | Per-item `style` goes through Vue's style binding, so an arbitrary string cannot become a stylesheet rule. |
| **localStorage** | Persistence stores id arrays only, never item payloads. Storage failures (private mode, quota) are swallowed rather than thrown. |

## What is your responsibility

- **Slots render your components.** Slot content is trusted code, not data. If
  you need rich content inside an item, render a trusted component in the
  `header` or `panel` slot rather than injecting HTML into item fields.
- **`load-children` runs your fetch.** Authorisation and input validation for
  lazily loaded nodes are the application's job.
- **`persist-key` names a localStorage key.** Do not derive it from untrusted
  input, and do not assume stored ids are still valid after a data change.

## What this package does not do

- no network requests
- no usage tracking or analytics
- no install scripts (`preinstall`, `install`, `postinstall`)
- no runtime dependencies beyond the Vue peer dependency
- no access to cookies, `sessionStorage` or any storage other than the single
  `persist-key` entry you opt into

See [README → Security](README.md#security) for the same table in context.

## Release integrity

Every publish runs `prepublishOnly` → `check:package`, which rebuilds the
library and fails if a declared entry point is missing from the tarball or if
development files (`playground/`, `scripts/`, build configs) leak into it.
