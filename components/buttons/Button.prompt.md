Primary call-to-action button. Use `primary` (neon gradient) for the single most important action per view; `secondary`/`outline`/`ghost` for everything else.

```jsx
<Button variant="primary" size="lg" iconRight={<ArrowIcon/>}>Solicitar instalación</Button>
<Button variant="outline">Ver servicios</Button>
<Button variant="ghost" size="sm">Cancelar</Button>
```

Variants: `primary` | `secondary` | `outline` | `ghost`. Sizes: `sm` | `md` | `lg`. Supports `iconLeft`, `iconRight`, `fullWidth`, `disabled`.
