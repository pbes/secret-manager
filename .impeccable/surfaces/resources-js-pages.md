---
version: 1
slug: "resources-js-pages"
primary_target: "resources/js/pages"
related_targets: []
---

# Surface brief: Secret Manager app shell and pages

Scope: the whole authenticated app (directory canvas, secret detail, profile, admin users/trash/business log) and guest auth pages.
Mode: Operate. Audience: engineers fetching a credential mid-task; admins onboarding and auditing.
Job: find → reveal or copy → leave; admins manage people and evidence.
Constraints: WCAG 2.2 AA, keyboard first (Ctrl+K), light + dark (system default, switchable), one component per file, ≤150 lines per .tsx.

## Direction contract

THESIS: The group tree is a canvas you walk, not a file browser: child groups are tinted zones holding white secret cards, so structure and permission read at a glance. Refuses the category default of a sidebar tree plus a dense table of masked rows.

OWN-WORLD: Laravel Cloud's slate world as observed: Inter 14/13/20/16 at weights 400/500, text #1C2024, secondary #60646C, muted #6B6E77 (darkened from #8B8D98 for AA small text), flat slate canvas #F9F9FB under a light header band #FCFCFD (no dotted grid: rejected by the user on 2026-12-18), borders #E6E7E9, white cards radius 12 with a hairline border plus a soft two-layer shadow in both themes, borderless zones radius 16 with a faint cool tint, buttons radius 8 (soft variant chosen by the user, 2026-12-18), pill role badges, primary blue #005CEC, create buttons solid black, success green dot #208368, pastel letter avatars. Dark mode from the dark slate scale.

STORY: The visitor lands on the canvas, sees which groups they can open (role chip, lock for hidden/crumb), opens a zone, presses Copy on a card (value never shown, clipboard clears in 30 s) or Reveal (auto-hides in 30 s), and leaves. Admins switch to Users, Trash or Business log tabs.

FIRST VIEWPORT: Top bar (logo mark, centred Ctrl+K search field, avatar menu); underline tab row (Directory, and for admins Users, Trash, Business log); below, a centred 72rem (1008 px at the 14 px root) column on the flat slate canvas (admin tables: 80rem), led by the breadcrumb trail (Directory › groups › current; moved out of the top bar at the user's request, 2026-12-18), then the page title with the black "New group"/"New secret" action at the right, then zones of cards.

FORM: seed: none (incumbent) — this is a polish pass on the shipped zones-and-cards canvas, which the user has iterated on directly (copy overflow, in-place reveal, equal-height card rows, breadcrumbs in content); the world itself is pinned by "App should get inspired by Laravel Cloud UI look and feel" (user request) and SPEC.md §11 observed tokens.

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
