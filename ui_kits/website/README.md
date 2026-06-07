# Website UI Kit — Linkar Service

High-fidelity recreation of the Linkar Service marketing site: a dark, neon-tech
landing page for a security & technology services company in La Guaira / Caracas.

## Screens
`index.html` is an interactive single-page site with smooth-scroll navigation:
- **SiteHeader** — sticky glass nav + WhatsApp CTA
- **Hero** — headline, stats, product hero image, neon glow backdrop
- **Services** — four service tiles (cámaras, cerco eléctrico, computación, redes)
- **WhyUs** — three trust features over a neon backdrop
- **Contact** — working quote form with service chips + success state
- **SiteFooter**

## Composition
Pulls primitives from the design system bundle (`window.LinkarServiceDesignSystem_df2e03`):
`Button`, `Badge`, `Tag`, `Input`, `Card`, `ServiceCard`. Kit-local pieces
(`SiteHeader`, `Hero`, …) and the `LkIcon` set are attached to `window` and loaded
as `text/babel` files.

## Icons
`icons.jsx` — inline stroke SVGs (Lucide-style, 2px) covering the brand's service
lines and contact glyphs. Substitute real Lucide/Heroicons in production.
