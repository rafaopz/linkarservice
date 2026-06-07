# Linkar Service — Design System

> **Tecnología a su alcance.**
> Futuristic, neon-tech brand system for **Linkar Service** — professionals in
> security cameras, electric fencing, computing and networks, based in
> **La Guaira / Caracas, Venezuela**.

This project is a living design system: tokens, fonts, brand assets, reusable
React components and a full website UI kit. Consuming projects link the root
`styles.css` and read components from `window.LinkarServiceDesignSystem_df2e03`.

---

## 1. Company / Product Context

**Linkar Service** ("Servicio Linkar") is a technology & security services company.
Tagline: **"Tecnología a su alcance"** (*Technology within your reach*). Core lines
of business:

- 👷 **Cámaras de seguridad** — CCTV/IP camera systems (Hikvision-grade), DVR/NVR, remote viewing
- ⚡ **Cerco eléctrico** — electric perimeter fencing with alarm centrals
- 💻 **Computación** — computer sales, assembly, repair & maintenance
- 🔧 **Redes** — structured cabling, routers, business Wi-Fi

Market: residential + small business in the La Guaira and Caracas region.
Brand voice is bilingual-leaning Spanish, warm but professional.

### Sources provided
- `uploads/Logo linkar.png` — full lion+wordmark logo (grey master, 3811×3400)
- `uploads/Logo Linkar BLANCO.png` — white version (use on dark)
- `uploads/Logo Linkar Negro.png` — black version (use on light)
- `uploads/Publicidad productos.jpg` — product hero ad (camera/PC podium on neon)
- `uploads/Publicidad productos1.jpg` — neon-purple fiber backdrop
- Brand note: deep purple background, neon pink/purple accents, clean white text,
  modern geometric sans (Montserrat / Roboto).

No codebase or Figma was provided — the system is derived from the logos, ad
creatives and the written brand note.

---

## 2. Content Fundamentals

- **Language:** Spanish (Venezuela). Headlines short and benefit-led
  ("Protegemos lo que más importa", "Tecnología a su alcance").
- **Voice:** confident, protective, approachable. Speaks to **"tu"** (informal you):
  *"Cuéntanos qué necesitas"*, *"tus cámaras vigiladas 24/7"*.
- **Casing:** Title case or sentence case for headings; **ALL-CAPS with wide
  tracking** reserved for eyebrows / technical labels (e.g. `TECNOLOGÍA A SU ALCANCE`).
- **Emoji:** used lightly in social/marketing copy to tag the four services
  (👷 ⚡ 💻 🔧). Do **not** use emoji inside the product UI — use the SVG icon set.
- **Numbers & specs:** rendered in mono (JetBrains Mono): `1080p`, `24/7`, IPs.
- **Locality:** lean into place — `#LaGuaira #Caracas` hashtags, local phone format.
- **Vibe:** high-tech, secure, premium-but-accessible. "Pro gear, friendly service."

Examples:
> *"Solicita tu cotización gratis — te respondemos el mismo día."*
> *"Un solo proveedor para proteger, conectar y equipar tu hogar o negocio."*

---

## 3. Visual Foundations

**Color.** Deep purple-black canvas with neon magenta as the hero accent.
- Surfaces ramp from `--ink-900` (#07030C void) → `--ink-700` (#1A0B24 cards).
- **Primary accent:** neon magenta `--neon-500` #ED1E97 (+ glow `--neon-300` #FF59C7).
- **Secondary:** purple `--purple-500` #9A30D1; tertiary violet `--violet-500`.
- Signature **`--grad-neon`** (purple→magenta) for CTAs, medallions, selected chips.
- Text is clean white ramp (`--text-100` → `--text-700`) — never pure-black backgrounds for text panels.

**Type.** Geometric sans throughout — **Montserrat** (400–800). Display headings are
heavy (800), tight tracking (`-0.02em`). **Space Grotesk** for uppercase eyebrows /
tech labels (tracking `0.16em`). **JetBrains Mono** for specs & numerics.

**Backgrounds.** Dark, futuristic, layered: radial neon glows, faint **circuit
grid** overlays (masked to fade), and real neon-fiber photography
(`assets/imagery/`). No flat gradients-as-decoration; glows are localized and soft.

**Borders & cards.** 1px borders (`--line` #34184A); cards use the
`--grad-surface` dark gradient with `--shadow-card` (soft black + subtle inner
top highlight). Featured cards get a neon edge + `--glow-neon-sm`.

**Corner radii.** Friendly but techy: cards `--radius-lg` (16px), inputs/buttons
mostly **pill** (`--radius-pill`) for CTAs, `--radius-md` for tiles & icon buttons.

**Elevation.** Two systems: (1) soft dark drop shadows for depth; (2) **neon glow**
shadows (`--glow-neon`, `--glow-purple`) for emphasis/active states — used sparingly.

**Motion.** Quick and crisp. `--dur-fast` 120ms for press, `--dur-base` 200ms for
hover/colour, `--ease-out` (decelerate). Buttons lift `translateY(-1px)` on hover
and intensify their glow; press = `scale(0.97)`. No bouncy/playful easing.

**Hover / press states.**
- Buttons: lift + stronger glow (primary), border→neon (secondary/outline), tint bg (ghost). Press: subtle scale-down.
- Cards: lift `-3px` + border→neon.
- Inputs: border→neon + soft neon glow ring on focus.
- Tags: fill with `--grad-neon` when selected.

**Transparency & blur.** Sticky header uses `rgba(ink)` + `backdrop-filter: blur(14px)`.
Status badges use ~14% tinted fills over their semantic colour.

**Imagery vibe.** Cool, dark, premium — neon magenta/purple light on near-black,
product shots on glossy podiums. Avoid warm or washed-out imagery.

---

## 4. Iconography

- **Style:** Lucide-style **line icons** — 2px stroke, rounded caps/joins,
  24px grid, `currentColor` so they inherit neon/text colours. Defined in
  `ui_kits/website/icons.jsx` as `window.LkIcon` (camera, fence, computer,
  network, shield, clock, wrench, phone, pin, mail, check, arrow).
- **Substitution note:** these are hand-built to match Lucide's metrics. In
  production, drop in **[Lucide](https://lucide.dev)** (or Heroicons outline) at
  the same 2px weight for full coverage — they're visually interchangeable.
- **Service medallions:** icons sit in a rounded square with a neon border +
  `--glow-neon-sm` and a 12%-magenta fill (see `ServiceCard`).
- **Emoji:** marketing/social only (👷 ⚡ 💻 🔧). Never inside the UI.
- **No multicolor / filled icon sets** — keep everything monoline.

---

## 5. Index / Manifest

**Root**
- `styles.css` — entry point (imports only). Consumers link this.
- `readme.md` — this guide.
- `SKILL.md` — Agent-Skill wrapper.

**Tokens** (`tokens/`, all `@import`ed by `styles.css`)
- `colors.css` · `typography.css` · `spacing.css` · `fonts.css`

**Foundation cards** (`guidelines/cards/`) — Design System tab specimens
- Colors: accents · surfaces · text & status
- Type: display · headings · labels & mono
- Spacing: scale · radii · elevation & glow
- Brand: logo · imagery & neon motif

**Components** (`components/`) — `window.LinkarServiceDesignSystem_df2e03`
- `buttons/` — **Button**, **IconButton**
- `feedback/` — **Badge**, **Tag**
- `surfaces/` — **Card**, **ServiceCard**
- `forms/` — **Input**, **Switch**

**UI Kits** (`ui_kits/`)
- `website/` — interactive marketing landing page (hero, services, why-us, contact, footer)

**Assets** (`assets/`)
- `logos/` — lion mark in white / black / grey
- `imagery/` — product hero ad + neon-purple backdrop

---

## 6. Namespace & usage

```html
<link rel="stylesheet" href="styles.css" />
<script src="_ds_bundle.js"></script>
<script type="text/babel">
  const { Button, Card, ServiceCard, Badge, Tag, Input, Switch, IconButton }
    = window.LinkarServiceDesignSystem_df2e03;
</script>
```

> **Font substitution flag:** Montserrat, Space Grotesk and JetBrains Mono are
> loaded from Google Fonts CDN (matches the brand's "Montserrat/Roboto" note). If
> you need a fully offline bundle, replace the `src` URLs in `tokens/fonts.css`
> with local woff2 files.
