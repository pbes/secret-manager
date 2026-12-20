---
name: Secret Manager
description: An on-prem secret manager whose group tree reads as a calm slate canvas of zones and cards.
colors:
  canvas: "#f9f9fb"
  panel: "#fcfcfd"
  card: "#ffffff"
  zone: "rgb(0 24 96 / 0.04)"
  zone-line: "transparent"
  line: "#ebebef"
  line-strong: "#d9d9e0"
  ink: "#1c2024"
  ink-2: "#60646c"
  ink-3: "#6b6e77"
  primary: "#005cec"
  primary-ink: "#ffffff"
  solid: "#1c2024"
  solid-ink: "#ffffff"
  success: "#208368"
  warning: "#ab6400"
  danger: "#ce2c31"
  danger-soft: "#feebec"
  focus: "#005cec"
  selection: "rgb(0 92 236 / 0.18)"
  canvas-dark: "#111113"
  panel-dark: "#151618"
  card-dark: "#1c1d20"
  zone-dark: "rgb(255 255 255 / 0.035)"
  zone-line-dark: "transparent"
  line-dark: "#2e3135"
  line-strong-dark: "#363a3f"
  ink-dark: "#edeef0"
  ink-2-dark: "#b0b4ba"
  ink-3-dark: "#8b8e98"
  primary-dark: "#3b8bff"
  solid-dark: "#edeef0"
  solid-ink-dark: "#111113"
  success-dark: "#3dd68c"
  warning-dark: "#ffca16"
  danger-dark: "#ff9592"
  danger-soft-dark: "#3b1219"
  focus-dark: "#70b8ff"
  selection-dark: "rgb(112 184 255 / 0.25)"
typography:
  headline:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 500
    lineHeight: "28px"
    letterSpacing: "-0.01em"
    fontFeature: "'cv11', 'ss01'"
  title:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: "24px"
    fontFeature: "'cv11', 'ss01'"
  body:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "20px"
    fontFeature: "'cv11', 'ss01'"
  label:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "18px"
    fontFeature: "'cv11', 'ss01'"
  caption:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: "16px"
    fontFeature: "'cv11', 'ss01'"
  mono:
    fontFamily: "ui-monospace, SFMono-Regular, JetBrains Mono, Menlo, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "18px"
rounded:
  tag: "5px"
  control: "8px"
  tile: "8px"
  card: "12px"
  zone: "16px"
  full: "9999px"
spacing:
  unit: "3.5px"
  xs: "7px"
  sm: "10.5px"
  md: "14px"
  lg: "17.5px"
  xl: "21px"
  card: "12.25px"
  page-top: "35px"
  page-bottom: "56px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-ink}"
    rounded: "{rounded.control}"
    padding: "0 10.5px"
    height: "28px"
    typography: "{typography.body}"
  button-solid:
    backgroundColor: "{colors.solid}"
    textColor: "{colors.solid-ink}"
    rounded: "{rounded.control}"
    padding: "0 10.5px"
    height: "28px"
  button-secondary:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 10.5px"
    height: "28px"
  button-secondary-hover:
    backgroundColor: "{colors.zone}"
  button-ghost:
    textColor: "{colors.ink-2}"
    rounded: "{rounded.control}"
    padding: "0 10.5px"
    height: "28px"
  button-ghost-hover:
    backgroundColor: "{colors.zone}"
    textColor: "{colors.ink}"
  button-danger:
    backgroundColor: "{colors.card}"
    textColor: "{colors.danger}"
    rounded: "{rounded.control}"
    height: "28px"
  button-danger-hover:
    backgroundColor: "{colors.danger-soft}"
  button-small:
    rounded: "{rounded.control}"
    padding: "0 8.75px"
    height: "24.5px"
    typography: "{typography.label}"
  input:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 8.75px"
    height: "28px"
  card:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.card}"
    padding: "12.25px"
  zone:
    backgroundColor: "{colors.zone}"
    rounded: "{rounded.zone}"
    padding: "8.75px"
  key-tile:
    textColor: "{colors.ink-2}"
    rounded: "{rounded.tile}"
    size: "24.5px"
  key-hint:
    textColor: "{colors.ink-3}"
    rounded: "{rounded.tag}"
    padding: "0 5.25px"
    typography: "{typography.caption}"
  value-well:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.control}"
    padding: "3.5px 3.5px 3.5px 7px"
  badge:
    backgroundColor: "{colors.zone}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.full}"
    padding: "0 7px"
    height: "17.5px"
    typography: "{typography.caption}"
  badge-primary:
    textColor: "{colors.primary}"
    rounded: "{rounded.full}"
    height: "17.5px"
  tab:
    textColor: "{colors.ink-2}"
    padding: "8.75px 0"
    typography: "{typography.body}"
  tab-active:
    textColor: "{colors.ink}"
  popover-menu:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "5.25px"
---

# Design System: Secret Manager

## Overview

**Creative North Star: "The Walkable Slate"**

The group tree is a canvas you walk, not a file browser. A flat slate canvas sits under a pale header band; child groups appear on it as softly tinted, borderless zones, and each zone holds white cards, one per secret or subgroup. Structure and permission read at a glance: the nesting is visible as zone-holds-card, and a small pill-shaped role badge on every zone and card says what the visitor may do. The look is taken from Laravel Cloud's slate world as observed (Inter, thin cool-grey borders, soft card shadows, one saturated blue), with no Laravel branding.

Density is operational. The type ramp tops out at 22 px for the page title, controls are 28 px tall, and the gutter between cards is 7 px, so a full group of credentials fits in one desktop viewport. Colour is almost absent: neutrals carry the whole interface, and the single blue appears on the one action that matters per value (Copy), on links, on focus, and on the editor badge. Exposure is designed to be deliberate. A secret value is a fixed six-dot mask until the visitor asks, and asking swaps the mask for the value in the same spot, with a visible countdown to when it hides again.

The finish is "Soft", the user's choice on 2026-12-18 from three small refinement options, taken a little further at their request: rounder corners in nested steps, pill badges, zones that are a cool tint with no edge, lighter hairlines, and a gentle two-layer shadow on cards, with a deeper one for anything that floats or is hovered. The user rejected a dotted or gridded background: the canvas is flat.

**Key Characteristics:**
- Flat slate canvas, pale header band, borderless tinted zones, white cards.
- Inter at 14 px body on a 14 px root; weights 400 and 500 only.
- One accent (blue) reserved for Copy, links, focus and the editor role.
- Hairline borders on cards and controls; soft two-layer shadows on cards and raised layers.
- Rounded in nested steps (5 / 8 / 12 / 16 px), badges as pills.
- Inline working panels above the canvas instead of modals.
- Full light and dark parity from the dark slate scale.

## Colors

A cool neutral slate scale with one saturated blue; status colours appear only as small dots, text or the impersonation band.

### Primary
- **Operator Blue** (`primary`; dark `primary-dark`): the Copy button on every secret value, text links (group path, link variant), the focus ring, text selection tint, and the editor role badge (blue text on 10 % blue). Nothing else is blue.

### Neutral
- **Slate Canvas** (`canvas`): the page background below the header. Flat, never patterned.
- **Header Band** (`panel`): the top bar and tab row, table header rows, and the inside of the value well, one step lighter than the canvas.
- **Card White** (`card`): cards, panels, inputs, secondary buttons, popover menus, toasts.
- **Zone Tint** (`zone`): a cool, faintly blue translucent tint (rgb(0 24 96 / 0.04) light, white at 3.5 % dark) for the regions that group cards. Its edge token `zone-line` is transparent in both themes, so zones are defined by tint alone. The same tint is the hover fill for ghost and secondary buttons, menu items and breadcrumb links, and the fill of neutral badges.
- **Hairline** (`line`): every border and divider, lightened to #ebebef in light mode so card edges stay quiet. **Hairline Strong** (`line-strong`): card hover border, dashed empty-state border, scrollbar thumb.
- **Ink** (`ink`): headings, body text, active tab underline. **Ink 2** (`ink-2`): secondary text, descriptions, inactive tabs. **Ink 3** (`ink-3`): muted labels, table headers, icons, countdowns, placeholders. Light Ink 3 was darkened to #6b6e77 so 12-13 px muted text clears WCAG AA on the canvas.
- **Solid** (`solid` / `solid-ink`): the black main-action button (create, invite, form submit, Edit on the secret page); inverts to near-white in dark mode.

### Status
- **Success** (`success`): the dot beside "Active" and the toast check. **Warning** (`warning`): the impersonation band (black text on it). **Danger** (`danger`, fill `danger-soft`): the destructive button text and hover, invalid input border, field errors.

### Named Rules
**The One Blue Rule.** Blue marks the one primary act on a value (Copy), links, focus and the editor role. A second blue filled button on the same screen is a mistake; creation and submits use Solid, not Primary.

**The Never By Colour Alone Rule.** Every status dot is paired with its word, and every role badge carries its label.

## Typography

**Body Font:** Inter Variable (with ui-sans-serif, system-ui), feature settings `cv11`, `ss01`.
**Mono Font:** the system monospace stack (ui-monospace, SFMono-Regular, JetBrains Mono, Menlo), used for revealed secret values, permalinks and business-log action codes.

**Character:** one neutral grotesk at two weights, set small and tight; hierarchy comes from size steps of 12/13/14/16/22 px and from ink tone, not from weight contrast.

### Hierarchy
- **Headline** (500, 22 px, 28 px, -0.01em tracking): the page title (group name, secret name, "Users"). One per page. The guest pages (login) keep a 20 px title inside their card.
- **Title** (500, 16 px, 24 px): panel and section headings, empty-state titles, the search palette input.
- **Body** (400, 14 px, 20 px): the default for everything, including button labels at medium size, card names (500), tab labels.
- **Label** (400, 13 px, 18 px): secondary lines on cards, breadcrumbs, zone headers, table headers, detail-row labels, small button labels; form labels use 500.
- **Caption** (500, 12 px, 16 px): badges, the Ctrl K key hint, counts.
- **Mono** (400, 13 px): a revealed value, wrapped with its line breaks kept, selectable in one click.

### Named Rules
**The Two Weights Rule.** Only 400 and 500 appear. Emphasis is ink tone or the next size step, never bold.

**The Tabular Count Rule.** Countdowns, counts and dates use tabular figures so a ticking "29 s" never shifts its neighbours.

## Layout

The root font size is 14 px, so every rem-based length in the build is 14 px based: one spacing unit is 3.5 px, and the content column of 72 rem is 1008 px. Media-query breakpoints stay at the browser default (sm 640 px, md 768 px, lg 1024 px).

- **Shell:** a pale header band holds the 56 px top bar (logo and name at left, the search field centred, avatar menu at right) and the underline tab row (Directory; Users, Trash and Business log for admins). Horizontal padding is 14 px on phones, 21 px from sm.
- **Content column:** centred, 1008 px max for the directory canvas, secret detail and profile; 1120 px max (80 rem) for admin tables (users, trash, business log), which need the width. Top padding 28 px (35 px from sm), bottom 56 px, and 21 px between stacked blocks.
- **Breadcrumbs** lead the content column above the page title once there is a parent to link back to (Directory › groups › current); they never sit in the header. Ancestors are links, the current page is plain ink, a group the visitor cannot open shows a lock and no link.
- **Page header:** title at left (with its role badge), actions at right, wrapping below on narrow screens. On phones secondary group actions fold into a "…" menu so the create button keeps its row.
- **Directory home:** a "Recently used" zone first (up to four secret cards the visitor last copied or revealed, each with its group path), then one zone per root group holding its subgroups as group cards, so the first level of the tree is walkable without a click.
- **Canvas:** zones stack with a 10.5 px gap. A zone pads its cards by 8.75 px; its header row sits above them with 5.25 px side inset.
- **Card grid:** a 7 px gutter, one column on phones, two from sm, three from lg for group cards. Secret cards stay at two per row so the value well and its controls have room. Cards pad their content by 12.25 px. Cards in a row stretch to one height, and the value well is pushed to the card's bottom edge so the wells align.
- **Detail rows:** a 140 px (10 rem) label column and a fluid value column from sm, stacked on phones.

**The Equal Row Rule.** Every card in a grid row is the same height; footers (counts, the value well) sit on the bottom edge.

## Elevation & Depth

Mostly flat, with tonal layering doing the structural work (canvas, zone tint, white card) and soft shadows reserved for things that hold content, float above it, or can be pressed.

### Shadow Vocabulary
- **Card** (light `0 1px 2px rgb(16 24 40 / 0.04), 0 4px 12px -3px rgb(16 24 40 / 0.07)`; dark `0 1px 2px rgb(0 0 0 / 0.3), 0 4px 12px -3px rgb(0 0 0 / 0.35)`): every card at rest, always with its hairline border; also the empty-state icon tile.
- **Raised** (light `0 2px 6px rgb(16 24 40 / 0.05), 0 14px 28px -8px rgb(16 24 40 / 0.14)`; dark `0 2px 6px rgb(0 0 0 / 0.35), 0 14px 28px -8px rgb(0 0 0 / 0.6)`): inline working panels, popover menus, toasts, the login card, and a group card on hover.
- **Control** (light `0 1px 2px rgb(16 24 40 / 0.05)`; dark `0 1px 2px rgb(0 0 0 / 0.25)`): secondary and danger buttons, so bordered buttons read as pressable against a white card.
- **Overlay** (`0 24px 64px -16px rgb(0 0 0 / 0.35)` over a 30 % black backdrop): the Ctrl+K search palette only.

### Named Rules
**The Border Plus Shadow Rule.** A card always carries both its hairline and its soft shadow; neither alone. Zones carry neither: no shadow and no edge, only the tint.

**The Lift On Hover Rule.** Only a group card, the one card that is a whole link, responds to hover with depth: it rises 1 px, its border strengthens and it takes the raised shadow over 200 ms ease-out. Under reduced motion it does not move; the border and shadow still change.

**The No Modal Rule.** Create, edit and members open as a raised panel inline above the canvas; the page stays in view. The Ctrl+K search palette is the one overlay.

## Shapes

Softly rounded rectangles in four nested steps: 5 px tags (the Ctrl K key hint, business-log action codes, the theme switch buttons), 8 px controls and tiles (buttons, inputs, menu items, the value well, the secret-card key tile, letter avatars), 12 px cards (cards, panels, popovers, toasts, the empty-state icon tile), and 16 px zones (zones, the empty-state well, the search palette). The outer shape is always the rounder one, so a card sits visibly inside a zone and a control inside a card. Role badges are full pills, as are status dots and the six mask dots. Empty states use a dashed strong hairline; every other border is solid, and zones have none.

## Components

### Buttons
Restrained and compact; all share one base: 8 px radius, 500 weight, a 16 px leading icon when present, no wrap, a 150 ms state transition.
- **Sizes:** medium 28 px tall with 10.5 px side padding and 14 px text; small 24.5 px tall with 8.75 px side padding and 13 px text, used inside value wells and cards.
- **Primary (blue):** Copy only. Hover brightens by 10 %.
- **Solid (black, near-white in dark):** the page's main act: creation ("New group", "New secret", "Invite user"), form submits, filters, and Edit on the secret page. One per toolbar. Hover drops to 90 % opacity.
- **Secondary:** white with a hairline and the control shadow; hover fills with zone tint. The default for toolbar actions (Members, Edit, New subgroup, Move).
- **Ghost:** ink-2 text, no border; hover fills with zone tint and darkens the text. Reveal and Hide use it.
- **Danger:** white with a hairline, the control shadow and danger text; hover fills with danger-soft.
- **Link:** blue text, underline on hover.
- **Disabled:** 50 % opacity, not-allowed cursor.
- **Focus:** a 2 px focus-colour outline, offset 2 px, on every focusable element.

### Badges (role chips)
- **Style:** full pills, 17.5 px tall, 7 px side padding, 12 px medium text. Neutral is zone tint with ink-2 text (viewer, hidden, no access with a lock or eye-off icon); primary is 10 % blue with blue text (editor).

### Cards / Containers
- **Card:** white, 12 px radius, hairline, card shadow, 12.25 px padding on the canvas. A group card is one link (the name's hit area stretches across the card) with a pastel letter avatar, name, one-line description and a bottom row of counts and role badge; it lifts on hover (see The Lift On Hover Rule). A secret card leads with an 8 px key tile (24.5 px, hairline, ink-2 key icon) and has no hover state.
- **Zone:** zone tint, no border, 16 px radius, 8.75 px padding, a 13 px header row with a folder (or lock) icon, the linked group name, the role badge, and a child count at right.
- **Section:** a titled card for settings pages, header and footer split by hairlines, 17.5 px side padding.
- **Data table:** a card holding the table, header row on the panel tone in 13 px ink-3, 14 px cell padding; scrolls sideways inside the card rather than breaking the page.
- **Empty state:** a dashed zone-tint well with a 12 px card-style icon tile, a title and one muted line.

### Inputs / Fields
- **Style:** white, hairline border, 8 px radius, 28 px tall, 14 px text, ink-3 placeholder.
- **Focus:** a 2 px outline in the focus colour.
- **Error:** the border turns danger and a danger message sits below.

### Navigation
- **Tabs:** 14 px labels with 17.5 px gaps; inactive ink-2 with a transparent 2 px bottom border, hover to ink; active is ink, weight 500, with a 2 px ink underline that sits on the header's bottom hairline.
- **Search trigger:** a full field from md (icon, "Search…", a 5 px-radius Ctrl K key hint) and a 28 px icon button on phones; Ctrl+K opens the palette (16 px radius, overlay shadow) with focus already in its input.
- **Popover menu:** a native top-layer popover, white, 12 px radius, raised shadow, 5.25 px padding; items are 8 px radius rows with a muted icon and zone-tint hover filling the whole row. It opens below its trigger aligned right, and closes on Escape, on any outside click, and after choosing an item.
- **Breadcrumbs:** 13 px, chevron separators in ink-3, ancestor links with a zone-tint hover fill on an 8 px radius.

### Secret Value Well (signature component)
The heart of the product: where a credential is fetched without being leaked.
- **Well:** panel tone inside a hairline, 8 px radius, 3.5 px padding (7 px on the left), value at left and actions at right.
- **Masked:** always six 5 px dots in muted ink, the same width for every secret so the mask never hints at length. Every value starts masked, including old versions in the history.
- **Revealed:** the value replaces the mask in place, in 13 px mono, line breaks kept, wrapping and scrolling past 168 px of height. It never adds a row. It claims at least 224 px so on a phone the actions drop beneath it instead of squeezing it.
- **Reveal / Hide:** a small ghost button. While shown it reads "Hide" with a tabular "29 s" countdown in ink-3; the value hides by itself at zero, and Escape hides it at once.
- **Copy:** a small primary button with the overlapping-squares copy icon (⧉) and a fixed minimum width of 115.5 px, so "Copied 29 s" (secondary style, check icon) never pushes the card wider. The clipboard clears after 30 s. Screen readers hear one announcement instead of every tick.
- **Non-secret copy:** public values and permalinks get a 24.5 px icon-only button with the same ⧉ icon in ink-3, turning to a check for 1.5 s.

### Avatars
Rounded-square (8 px tile) letter avatars on one of six pastel tints chosen stably from the name, with matching deep tints in dark mode; used for people and as the group mark on group cards.

## Do's and Don'ts

### Do:
- **Do** keep the canvas flat slate (#f9f9fb light, #111113 dark).
- **Do** nest shapes by radius: tag 5 px inside control 8 px inside card 12 px inside zone 16 px, with role badges as full pills.
- **Do** give every card both its hairline and the card shadow; give floating layers the raised shadow and bordered buttons the control shadow.
- **Do** let zones be tint only, with no border and no shadow.
- **Do** keep hover lift to the group card (1 px, 200 ms ease-out) and drop the movement under reduced motion.
- **Do** show a secret value in place of its mask, start every value masked, show the hide countdown, and hide on Escape.
- **Do** use the overlapping-squares copy icon (⧉) on every copy button, secret or public.
- **Do** give buttons whose label changes (Copy / Copied 29 s) a fixed footprint.
- **Do** make every card in a grid row the same height, with footers on the bottom edge.
- **Do** put breadcrumbs at the top of the content column, above the page title.
- **Do** use the 1008 px column for the directory and detail pages and the 1120 px column for admin tables.
- **Do** close menus on outside click, Escape and item choice, and let a menu item's hover fill its whole row.
- **Do** pair every status dot and role colour with its word.

### Don't:
- **Don't** put a dotted, grid or textured pattern on the canvas.
- **Don't** add a row, drawer or modal to show a revealed value.
- **Don't** put breadcrumbs in the header.
- **Don't** use a second blue filled button on a screen; creation and submits are Solid black.
- **Don't** use weights other than 400 and 500, or type larger than the 22 px page title inside the app.
- **Don't** open a modal for create, edit or members; use the inline raised panel.
- **Don't** set muted small text lighter than Ink 3 (#6b6e77 light).
