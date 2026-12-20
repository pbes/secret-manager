---
version: 1
slug: "resources-js-pages"
primary_target: "resources/js/pages"
related_targets: []
---

# Surface brief: Secret Manager app shell and pages

Scope: the whole authenticated app (directory, group, secret detail, profile, admin users/trash/business log) and guest auth pages. Replacement world chosen 2026-12-20 (the Laravel Cloud slate canvas is retired).
Mode: Operate. Audience: engineers fetching a credential mid-task; admins onboarding and auditing.
Job: find → reveal or copy → leave; admins manage people and evidence.
Constraints: WCAG 2.2 AA, keyboard first (Ctrl+K), light + dark (system default, switchable), one component per file, ≤150 lines per .tsx, ≤20-line functions. Avoid: generic SaaS template feel, hacker costume, anything that slows Copy.
Quality bar: 1Password / Bitwarden vault UIs and HashiCorp Vault / Doppler secret tables (user choice, 2026-12-20).

## Direction contract

THESIS: The category standard played straight: a persistent group tree in a dark sidebar and a dense, sortable table of secrets, so a credential is two glances and one click away. Refuses canvas metaphors (zones, walls, cards) for the working screens.

OWN-WORLD: Dark slate sidebar (#0f172a) with the group tree, counts and admin nav; white work area with a thin top bar for breadcrumbs and the avatar; Inter at 400/500/600; slate neutrals, one blue (#2563eb) for primary acts, links, focus and the editor badge; tables in a bordered 10 px radius frame with a slate-50 header row; masked values as six dots that reveal in the cell; icon buttons 30 px with Copy filled blue; amber/red pills for expiry.

STORY: The visitor sees every group they can open in the sidebar tree, clicks one (or Ctrl+K), scans the secrets table, presses Copy on the row (or Reveal, which swaps the dots for the value in the cell and hides after 30 s), and leaves. Home shows Recently used and a groups table. Admins reach Users, Trash and Business log from the sidebar's foot.

FIRST VIEWPORT: Left: 264 px dark sidebar (logo + name, search field with Ctrl K, "Groups" tree with counts, admin links at the bottom). Right: 56 px top bar with breadcrumbs and avatar menu; content padded 28 px: page title with role badge and actions at right (Members, Edit, blue "+ New secret"), a filter + sort row, then the secrets table (Name/public value, Value, Expires, Updated, Actions).

FORM: canon (the category standard, chosen by the user on the decision page), seed:e5eaab4ea38557e7 round; seed: none (pinned) — "The usual: A sidebar tree of groups and a tidy table of secrets, like most secret managers."

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
