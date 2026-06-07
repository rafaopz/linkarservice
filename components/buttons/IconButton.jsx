import React from 'react';

/**
 * Linkar Service — IconButton
 * Square/circular icon-only button. Pass an SVG/element as children.
 */
export function IconButton({
  children,
  variant = 'secondary',
  size = 'md',
  round = false,
  disabled = false,
  style = {},
  ...rest
}) {
  const dims = { sm: 36, md: 44, lg: 54 };
  const d = dims[size] || dims.md;

  const variants = {
    primary: { background: 'var(--grad-neon)', color: '#fff', boxShadow: 'var(--glow-neon-sm)', border: '1px solid transparent' },
    secondary: { background: 'var(--surface-raised)', color: 'var(--text-heading)', border: '1px solid var(--border-strong)' },
    ghost: { background: 'transparent', color: 'var(--text-body)', border: '1px solid transparent' },
  };
  const v = variants[variant] || variants.secondary;

  return (
    <button
      style={{
        width: d, height: d,
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        borderRadius: round ? 'var(--radius-pill)' : 'var(--radius-md)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.45 : 1,
        transition: 'transform var(--dur-fast) var(--ease-out), border-color var(--dur-base), background var(--dur-base)',
        ...v, ...style,
      }}
      disabled={disabled}
      onMouseEnter={(e) => { if (!disabled && variant !== 'primary') e.currentTarget.style.borderColor = 'var(--neon-500)'; }}
      onMouseLeave={(e) => { if (!disabled && variant !== 'primary') e.currentTarget.style.borderColor = variant === 'ghost' ? 'transparent' : 'var(--border-strong)'; }}
      onMouseDown={(e) => { if (!disabled) e.currentTarget.style.transform = 'scale(0.92)'; }}
      onMouseUp={(e) => { if (!disabled) e.currentTarget.style.transform = 'scale(1)'; }}
      {...rest}
    >
      {children}
    </button>
  );
}
