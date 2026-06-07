Selectable / removable chip for filters and category lists.

```jsx
<Tag selected onClick={...}>Cámaras</Tag>
<Tag onRemove={() => removeFilter('redes')}>Redes</Tag>
```

`selected` paints the neon gradient. Provide `onRemove` to render a close affordance.
