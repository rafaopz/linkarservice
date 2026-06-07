import React from 'react';

/**
 * Linkar Service — Button
 * Geometric, tech-forward button with a signature neon-magenta primary.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  iconLeft = null,
  iconRight = null,
  fullWidth = false,
  disabled = false,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: { padding: '0 14px', height: 36, fontSize: 13 },
    md: { padding: '0 20px', height: 44, fontSize: 14 },
    lg: { padding: '0 28px', height: 54, fontSize: 16 },
  };
  const s = sizes[size] || sizes.md;

  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'var(--space-2)',
    height: s.height,
    padding: s.padding,
    fontFamily: 'var(--font-body)',
    fontSize: s.fontSize,
    fontWeight: 'var(--fw-bold)',
    letterSpacing: '0.01em',
    borderRadius: 'var(--radius-pill)',
    border: '1px solid transparent',
    cursor: disabled ? 'not-allowed' : 'pointer',
    width: fullWidth ? '100%' : 'auto',
    opacity: disabled ? 0.45 : 1,
    transition: 'transform var(--dur-fast) var(--ease-out), box-shadow var(--dur-base) var(--ease-out), background var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-out)',
    whiteSpace: 'nowrap',
    WebkitTapHighlightColor: 'transparent',
  };

  const variants = {
    primary: {
      background: 'var(--grad-neon)',
      color: 'var(--text-on-accent)',
      boxShadow: 'var(--glow-neon-sm)',
    },
    secondary: {
      background: 'var(--surface-raised)',
      color: 'var(--text-heading)',
      borderColor: 'var(--border-strong)',
    },
    outline: {
      background: 'transparent',
      color: 'var(--neon-300)',
      borderColor: 'var(--neon-500)',
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text-body)',
    },
  };

  const v = variants[variant] || variants.primary;

  const onEnter = (e) => {
    if (disabled) return;
    e.currentTarget.style.transform = 'translateY(-1px)';
    if (variant === 'primary') e.currentTarget.style.boxShadow = 'var(--glow-neon)';
    if (variant === 'secondary') e.currentTarget.style.borderColor = 'var(--neon-500)';
    if (variant === 'outline') e.currentTarget.style.background = 'rgba(237,30,151,0.12)';
    if (variant === 'ghost') e.currentTarget.style.background = 'var(--surface-hover)';
  };
  const onLeave = (e) => {
    if (disabled) return;
    e.currentTarget.style.transform = 'translateY(0)';
    e.currentTarget.style.boxShadow = variant === 'primary' ? 'var(--glow-neon-sm)' : 'none';
    if (variant === 'secondary') e.currentTarget.style.borderColor = 'var(--border-strong)';
    if (variant === 'outline') e.currentTarget.style.background = 'transparent';
    if (variant === 'ghost') e.currentTarget.style.background = 'transparent';
  };
  const onDown = (e) => { if (!disabled) e.currentTarget.style.transform = 'translateY(0) scale(0.97)'; };
  const onUp = (e) => { if (!disabled) e.currentTarget.style.transform = 'translateY(-1px)'; };

  return (
    <button
      style={{ ...base, ...v, ...style }}
      disabled={disabled}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onMouseDown={onDown}
      onMouseUp={onUp}
      {...rest}
    >
      {iconLeft}
      {children}
      {iconRight}
    </button>
  );
}
