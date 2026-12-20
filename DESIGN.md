---
name: Secret Manager
description: An on-prem secret manager in the category standard - a dark group-tree sidebar beside dense secrets tables, one blue for Copy.
colors:
  canvas: "#ffffff"
  panel: "#f8fafc"
  card: "#ffffff"
  zone: "#f1f5f9"
  line: "#e2e8f0"
  line-strong: "#cbd5e1"
  ink: "#0f172a"
  ink-2: "#475569"
  ink-3: "#64748b"
  primary: "#2563eb"
  primary-ink: "#ffffff"
  solid: "#0f172a"
  solid-ink: "#ffffff"
  success: "#15803d"
  warning: "#b45309"
  danger: "#dc2626"
  danger-soft: "#fef2f2"
  focus: "#2563eb"
  selection: "rgb(37 99 235 / 0.18)"
  rail: "#0f172a"
  rail-raised: "#1e293b"
  rail-line: "#1e293b"
  rail-ink: "#cbd5e1"
  rail-ink-strong: "#ffffff"
  rail-ink-3: "#94a3b8"
  canvas-dark: "#0b1120"
  panel-dark: "#0f172a"
  card-dark: "#0f172a"
  zone-dark: "rgb(148 163 184 / 0.1)"
  line-dark: "#1e293b"
  line-strong-dark: "#334155"
  ink-dark: "#e2e8f0"
  ink-2-dark: "#a3b1c6"
  ink-3-dark: "#8b9ab0"
  primary-dark: "#3b82f6"
  solid-dark: "#e2e8f0"
  solid-ink-dark: "#0f172a"
  success-dark: "#4ade80"
  warning-dark: "#fbbf24"
  danger-dark: "#f87171"
  danger-soft-dark: "#3b1219"
  focus-dark: "#60a5fa"
  selection-dark: "rgb(96 165 250 / 0.25)"
  rail-dark: "#020617"
typography:
  headline:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: "28px"
    letterSpacing: "-0.01em"
    fontFeature: "'cv11'"
  auth-title:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 500
    lineHeight: "28px"
    fontFeature: "'cv11'"
  section-title:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: "24px"
    fontFeature: "'cv11'"
  panel-title:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: "24px"
    fontFeature: "'cv11'"
  body:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "20px"
    fontFeature: "'cv11'"
  label:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "18px"
    fontFeature: "'cv11'"
  caption:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: "16px"
    fontFeature: "'cv11'"
  mono:
    fontFamily: "ui-monospace, SFMono-Regular, JetBrains Mono, Menlo, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "18px"
rounded:
  tag: "5px"
  control: "7px"
  tile: "7px"
  card: "10px"
  zone: "12px"
  full: "9999px"
spacing:
  unit: "4px"
  row-gap: "2px"
  cell-y: "10px"
  cell-x: "16px"
  section: "12px"
  page-gap: "24px"
  page-x: "28px"
  page-top: "28px"
  page-bottom: "56px"
  rail-width: "256px"
  topbar-height: "56px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-ink}"
    rounded: "{rounded.control}"
    padding: "0 10px"
    height: "28px"
    typography: "{typography.label}"
  button-solid:
    backgroundColor: "{colors.solid}"
    textColor: "{colors.solid-ink}"
    rounded: "{rounded.control}"
    padding: "0 12px"
    height: "32px"
    typography: "{typography.body}"
  button-secondary:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 12px"
    height: "32px"
  button-secondary-hover:
    backgroundColor: "{colors.zone}"
  button-ghost:
    textColor: "{colors.ink-2}"
    rounded: "{rounded.control}"
    padding: "0 10px"
    height: "28px"
  button-ghost-hover:
    backgroundColor: "{colors.zone}"
    textColor: "{colors.ink}"
  button-danger:
    backgroundColor: "{colors.card}"
    textColor: "{colors.danger}"
    rounded: "{rounded.control}"
    height: "32px"
  button-danger-hover:
    backgroundColor: "{colors.danger-soft}"
  input:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 10px"
    height: "32px"
  rail:
    backgroundColor: "{colors.rail}"
    textColor: "{colors.rail-ink}"
    width: "{spacing.rail-width}"
    padding: "16px 12px"
  rail-row:
    textColor: "{colors.rail-ink}"
    rounded: "{rounded.control}"
    padding: "0 8px"
    height: "32px"
    typography: "{typography.label}"
  rail-row-active:
    backgroundColor: "{colors.rail-raised}"
    textColor: "{colors.rail-ink-strong}"
  topbar:
    backgroundColor: "{colors.canvas}"
    height: "{spacing.topbar-height}"
    padding: "0 28px"
  table-frame:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.card}"
  table-head:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink-3}"
    padding: "8px 16px"
    typography: "{typography.label}"
  table-cell:
    padding: "10px 16px"
  badge:
    backgroundColor: "{colors.zone}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.full}"
    padding: "0 8px"
    height: "20px"
    typography: "{typography.caption}"
  badge-editor:
    textColor: "{colors.primary}"
  card:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.card}"
---

# Design System: Secret Manager

## Overview

**Creative North Star: "The Two-Glance Vault"**

A credential is two glances and one click away. The first glance goes to the dark sidebar on the left, where every group the visitor may open sits in a foldable tree with its secret count; the second goes to the white work area, where the group's secrets stand as rows in a dense bordered table. The click is Copy, the one filled blue button on each row. Nothing between the visitor and the value is decorative: no canvases, no zones, no cards-as-tiles on the working screens. This is the category standard for secret managers played straight, held to the craft bar of 1Password and Bitwarden vaults and HashiCorp Vault and Doppler secret tables.

This world replaced the earlier Laravel Cloud-inspired "Walkable Slate" canvas (zones holding cards, underline tabs, breadcrumbs under the header) on 2026-12-20. There was no seeded world; the user picked this direction on a decision page.

The palette is Tailwind's slate run as neutrals with one blue. The sidebar is the only dark surface in light mode; in dark mode it sinks to near-black beneath a navy work area. Density is operational: 13 px table text, 32 px rail rows, 28 px row buttons, so a group of a dozen credentials fits one desktop viewport. Exposure stays deliberate: the value is six dots of fixed width until Reveal swaps it for the real value in the same cell, with a countdown on the Hide button, and it hides itself after 30 s. Rejected by the user: generic SaaS template feel, hacker costume (terminal greens, monospace everywhere, glitch), and anything that puts a step in front of Copy.

**Key Characteristics:**
- Dark slate sidebar with brand, Ctrl+K search, Directory link, group tree with counts, admin links at the foot.
- Sticky 56 px top bar with breadcrumbs on the left and the avatar menu on the right.
- Secrets and groups as rows in bordered tables with a slate-50 header row; no tile grids.
- Six-dot mask that reveals in place and hides after 30 s; Copy works without revealing.
- One blue, filled only on Copy; creation and submit buttons are solid slate.
- Inter at 400, 500 and 600; flat surfaces, with depth only on things that float.

## Colors

Slate neutrals carry the whole interface; one saturated blue marks Copy, links, focus and the editor role, and the dark rail frames the work area.

### Primary
- **Copy Blue** (#2563eb light, #3b82f6 dark): the filled Copy button on every secret row and value well, the editor badge tint, inline text links (group link on the secret page, error-page links), the logo mark in the rail, and the focus ring (#2563eb light, #60a5fa dark).

### Neutral
- **Work White** (#ffffff; #0b1120 dark): the work area canvas and the top bar (at 95% with a small backdrop blur).
- **Header Slate** (#f8fafc; #0f172a dark): table header rows, row hover, the value well's background.
- **Wash** (#f1f5f9; slate at 10% in dark): hover fill for ghost and secondary buttons, neutral badges, the key-icon tile, the revealed value's code background.
- **Hairline** (#e2e8f0; #1e293b dark) and **Strong Hairline** (#cbd5e1; #334155 dark): table frames, row dividers, input borders; the strong one for muted chip rings, dashed empty states and scrollbars.
- **Ink** (#0f172a), **Ink 2** (#475569), **Ink 3** (#64748b): titles and names; dates, descriptions and secondary copy; column headers, counts and the mask dots (at 60%).
- **Solid Slate** (#0f172a on #ffffff; inverted to #e2e8f0 on #0f172a in dark): creation and submit buttons (New secret, New group, Invite, Save, Sign in, Edit).

### Rail
- **Rail Slate** (#0f172a; #020617 dark) with **Rail Raised** (#1e293b) for the active row, hover (at 60%) and the search field, **Rail Ink** (#cbd5e1) for rows, **Rail Ink Strong** (#ffffff) for the brand and active row, **Rail Ink 3** (#94a3b8) for icons, counts, section labels and locked ancestors.

### Status
- **Success** (#15803d; #4ade80 dark), **Warning** (#b45309; #fbbf24 dark), **Danger** (#dc2626; #f87171 dark) with **Danger Soft** (#fef2f2; #3b1219 dark): status chips at 10 to 12% tint with a 25% inset ring, the danger button's text and hover, invalid input borders, the impersonation banner (warning fill, black text).

### Named Rules
**The One Filled Blue Rule.** Copy is the only filled blue button in the product. Creation, saving and signing in use Solid Slate; Reveal is a ghost button beside Copy. A second filled blue on a screen is a mistake.

**The Rail Stays In The Rail Rule.** The `rail-*` tokens are used only inside the sidebar, and the work area never borrows them; the work area's own neutrals never appear in the sidebar.

**The Never By Colour Alone Rule.** Every status chip carries its word next to its dot, every role badge carries its label, and a locked ancestor carries a lock icon with an accessible name.

## Typography

**Sans:** Inter Variable (fallback ui-sans-serif, system-ui) with the `cv11` single-storey a, for everything but values. **Mono:** ui-monospace, SFMono-Regular, JetBrains Mono, Menlo, used only for revealed secret values and version values.

The ramp is compressed for density: every role sits between 12 and 22 px.

### Hierarchy
- **Headline** (600, 22/28 px, -0.01em): the page title in PageHeader, one per page.
- **Auth Title** (500, 20/28 px): the title inside the centred sign-in and recovery card.
- **Section Title** (600, 16/24 px): SectionHeading above a table ("Secrets here", "Recently used").
- **Panel Title** (500, 16/24 px): heads of inline panels, settings sections and empty states.
- **Body** (400, 14/20 px): page copy, descriptions, inputs, md buttons.
- **Label** (400 or 500, 13/18 px): table cells and column headers, rail rows, breadcrumbs, sm buttons, field labels (500).
- **Caption** (500, 12/16 px): badges, status chips, rail counts, the Ctrl K key cap and the rail section labels.
- **Mono** (400, 13/18 px): a revealed value, pre-wrapped and select-all.

### Named Rules
**The Three Weights Rule.** Only 400, 500 and 600 appear. 600 is reserved for the page headline, section titles over tables and the brand name in the rail; names, labels and buttons take 500; nothing is bold.

**The Tabular Count Rule.** Counts, dates and the reveal countdown use tabular figures so a ticking "29 s" never shifts its neighbours.

## Layout

A two-column shell: a 256 px sidebar (sticky, full height from 1024 px up) and a fluid work area. Below 1024 px the sidebar becomes a drawer that slides in from the left over a 40% slate-950 backdrop, opened by a menu button at the start of the top bar.

The top bar is 56 px, sticky, with a hairline beneath. The work area is padded 28 px on the sides from 640 px up (16 px below), 28 px at the top and 56 px at the bottom. Content is capped at 1280 px for the directory, group and secret pages and at 1440 px for admin tables (Users, Trash, Business log), left-aligned beside the rail. Page blocks stack with a 24 px gap; a section title and its table sit 12 px apart.

Spacing runs on Tailwind's 4 px unit. Table cells are 16 px by 10 px, header cells 16 px by 8 px. Rail rows are 32 px tall and 2 px apart; the rail itself is padded 16 px by 12 px with 16 px between its blocks. Each tree level indents by 20 px, the width of the fold toggle, so child names line up under their parent's name.

**The Table Not Tiles Rule.** Secrets and groups are always rows in a DataTable, never a grid of cards. A table scrolls sideways inside its frame (secrets from 52 rem, groups from 36 rem) rather than wrapping its cells.

## Elevation & Depth

Flat with hairlines. Tables, sections and cards sit on the work area with a 1 px border and a shadow so faint it reads as none; real depth is kept for things that float above the page.

### Shadow Vocabulary
- **card** (`0 1px 2px rgb(15 23 42 / 0.04)`; dark `0 1px 2px rgb(0 0 0 / 0.3)`): table frames, settings sections, the empty-state icon tile.
- **control** (`0 1px 2px rgb(15 23 42 / 0.05)`; dark `0 1px 2px rgb(0 0 0 / 0.25)`): secondary and danger buttons.
- **raised** (`0 2px 6px rgb(15 23 42 / 0.06), 0 16px 32px -12px rgb(15 23 42 / 0.22)`; dark at 0.35 and 0.6 black): inline working panels, the avatar popover, the toast, the sign-in card.
- **palette** (`0 24px 64px -16px rgb(0 0 0 / 0.35)` with a 30% black backdrop): the Ctrl+K search dialog only.

### Named Rules
**The Float Earns Shadow Rule.** Only something that floats or interrupts (panel, popover, toast, auth card, search palette) takes a visible shadow. Rows never lift on hover; they take the Header Slate fill.

**The Inline Panel Rule.** Create, edit and members open as a raised panel inline at the top of the page; the page stays in view. The Ctrl+K palette is the one modal.

## Shapes

Gently rounded and nested: 5 px for tags and the tree toggle, 7 px for buttons, inputs, rail rows and icon tiles, 10 px for table frames, cards, panels and popovers, 12 px for the search palette and dashed empty states. Badges and status chips are full pills; the mask dots are 5 px circles. The logo is a rounded square with a keyhole. Hairlines are 1 px everywhere; empty states use a dashed strong hairline.

## Components

### Buttons
Quiet until it matters. Two sizes: sm (28 px, 10 px sides, 13 px text) for row actions, md (32 px, 12 px sides, 14 px text) for page and form actions; 500 weight, 7 px radius, icons at 16 px (14 px in sm).
- **Primary** (Copy Blue, white text; hover brightness 110%): Copy only. After a copy it flips to Secondary with a check icon.
- **Solid** (Solid Slate; hover 90% opacity): New secret, New group, Invite, Edit, form submits, Sign in.
- **Secondary** (white, hairline, control shadow; hover Wash): the default button, Cancel, Members.
- **Ghost** (Ink 2, no fill; hover Wash and Ink): Reveal and Hide in rows, menu and close buttons.
- **Danger** (white, hairline, Danger text; hover Danger Soft): delete and move-away actions, enabled only once the exact name is typed.
- **Disabled:** 50% opacity, not-allowed cursor.

### Sidebar (signature)
The dark rail. Brand row (logo in Copy Blue, name in 600), the search field (32 px, Rail Raised at 60%, a Ctrl K key cap), the Directory link, a "Groups" section label over the tree, then for admins a hairline and the Admin section with Users, Trash and Business log. Every row shares one class: 32 px, 7 px radius, 13 px, 16 px icon in Rail Ink 3; active rows take Rail Raised, 500 weight and white, hover rows Rail Raised at 60%. Tree rows add a 20 px chevron toggle (rotates 90 degrees when open), a folder icon that opens on the current group, and a right-aligned tabular count. An ancestor the visitor may not open shows a lock and is not a link. Section labels (12 px, 500, uppercase, wide tracking, Rail Ink 3) exist only in the rail.

### Top Bar and Breadcrumbs
Sticky, 56 px, canvas at 95% with backdrop blur and a bottom hairline. Breadcrumbs (13 px, chevron separators) link every ancestor in Ink 2 with a Wash hover; the current page is Ink and unlinked; a locked ancestor shows a lock and no link. The avatar (28 px rounded-square letter tile) opens a popover with profile, appearance, language and sign out.

### Data Table (signature)
A card-radius frame with a hairline and card shadow, overflow scrolling sideways. Header row in Header Slate with 13 px Ink 3 labels at 400; rows divided by hairlines and filled Header Slate on hover. An empty column name makes an unlabeled actions column.
- **Secret row:** a 28 px Wash key tile, the name in 500 Ink linking to the secret, the public value or description beneath in Ink 3; the value cell (288 px); Expires; Updated in tabular Ink 2; then Reveal (ghost, fixed 108 px) and Copy (primary, fixed 132 px) right-aligned. A visitor who may only see the secret exists gets "members only" and no actions.
- **Group row:** a letter avatar, name and description; secret and subgroup counts; the access badge.

### Secret Value (signature)
- **Mask:** six 5 px dots in Ink 3 at 60%, always the same width so it never hints at length, with a screen-reader label.
- **In a row:** Reveal swaps the dots for the value in a Wash code chip (mono 13 px, pre-wrapped, select-all, scrolling inside a 96 px max height). The Reveal button becomes Hide with a tabular countdown; both share one width so Copy never moves.
- **On the secret page:** a value well (7 px radius, hairline, Header Slate fill) holds the mask or the revealed value (up to 192 px tall) with the actions on the right; a revealed value claims at least 256 px so on a phone the actions wrap below it.

### Badges and Status Chips
20 px full pills, 12 px 500. Role badges: Editor in Copy Blue on a 10% blue tint, Viewer and markers (hidden, crumb) in Ink 2 on Wash, with icons for the markers. Status chips (expiry, user status) pair a 6 px dot with the word on a tinted fill with an inset ring; expiry shows a chip only when expired or within the warning window, otherwise the plain date, or a dash.

### Inputs
32 px, 7 px radius, hairline border, white fill, 10 px sides, 14 px text, Ink 3 placeholder; focus draws the 2 px focus outline; invalid inputs take a Danger border with the message below. Labels are 13 px 500 Ink above the field. The group filter appears beside the section title only at six or more secrets; below that the title shows the count.

### Panels, Sections and Empty States
- **Panel:** a raised card with a hairline-ruled header (panel title, close icon) and a 16 px body; Cancel and a Solid submit at the foot.
- **Section:** a card for settings pages with a ruled header, 20 px by 16 px body and an optional right-aligned footer.
- **Empty state:** a dashed 12 px-radius well on Wash, a 40 px icon tile, a panel title and one muted line.

### Avatars
Rounded-square letter tiles (7 px radius; 20, 28 or 36 px) in one of six pastel tints picked from the name, stable per name, with matching dark-mode tints. They mark people and groups; they never stand in for a role.

### Feedback
A toast at bottom centre (card radius, raised shadow, success check, dismiss) announces flashes politely. The impersonation banner is a full-width warning strip above the top bar with a one-click stop.

## Do's and Don'ts

### Do:
- **Do** keep Copy the only filled blue button (#2563eb light, #3b82f6 dark) and keep its width fixed (132 px) so the copied state never shifts the row.
- **Do** put secrets and groups in a DataTable with the Header Slate (#f8fafc) header row and 16 by 10 px cells.
- **Do** mask values with exactly six dots and reveal them in place, with the countdown on Hide and the 30 s auto-hide.
- **Do** use Solid Slate for creation and submit (New secret, Save, Invite, Sign in).
- **Do** keep every sidebar entry on the shared 32 px rail row, with the active row on Rail Raised (#1e293b).
- **Do** open create, edit and members as an inline raised panel at the top of the page.
- **Do** pair every status colour with a word and every locked group with a lock icon.
- **Do** use tabular figures for counts, dates and countdowns.

### Don't:
- **Don't** bring back zones, group cards, card grids or underline tabs on the working screens; that canvas world is retired.
- **Don't** add a second filled blue button, or make New secret blue.
- **Don't** use weights other than 400, 500 and 600, or 600 below the section-title level.
- **Don't** use rail tokens in the work area or work-area neutrals in the rail.
- **Don't** add uppercase tracked labels outside the sidebar; the rail's section labels are navigation, not a page style.
- **Don't** put a modal, confirmation or extra step in front of Copy.
- **Don't** give table rows a shadow or lift on hover.
- **Don't** reach for terminal greens, monospace UI text or other hacker costume; mono is for values only.
- **Don't** let a revealed value grow the row; it scrolls inside its cell.
