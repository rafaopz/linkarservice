import React from 'react';

/**
 * Linkar Service — Card
 * Surface container with the brand's dark gradient and soft elevation.
 * `glow` adds a neon edge for highlighted/featured cards.
 */
export function Card({ children, glow = false, hover = true, padding = 'var(--space-5)', style = {}, ...rest }) {
  const [h, setH] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        background: 'var(--grad-surface)',
        border: `1px solid ${glow || (hover && h) ? 'var(--neon-500)' : 'var(--border-default)'}`,
        borderRadius: 'var(--radius-card)',
        padding,
        boxShadow: glow ? 'var(--glow-neon-sm), var(--shadow-card)' : 'var(--shadow-card)',
        transition: 'border-color var(--dur-base) var(--ease-out), transform var(--dur-base) var(--ease-out)',
        transform: hover && h ? 'translateY(-3px)' : 'translateY(0)',
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
