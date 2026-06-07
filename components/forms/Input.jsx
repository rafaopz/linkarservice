import React from 'react';

/**
 * Linkar Service — Input
 * Text field on dark surface with neon focus ring.
 */
export function Input({ label, hint, error, iconLeft = null, type = 'text', style = {}, id, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  const inputId = id || `in-${Math.random().toString(36).slice(2, 8)}`;
  const borderColor = error ? 'var(--danger)' : focus ? 'var(--neon-500)' : 'var(--border-strong)';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', ...style }}>
      {label && (
        <label htmlFor={inputId} style={{
          fontFamily: 'var(--font-label)', fontSize: 12, fontWeight: 'var(--fw-bold)',
          letterSpacing: 'var(--ls-wide)', textTransform: 'uppercase', color: 'var(--text-muted)',
        }}>{label}</label>
      )}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '10px',
        background: 'var(--surface-raised)',
        border: `1px solid ${borderColor}`,
        borderRadius: 'var(--radius-md)',
        padding: '0 14px', height: 46,
        boxShadow: focus && !error ? 'var(--glow-neon-sm)' : 'none',
        transition: 'border-color var(--dur-base), box-shadow var(--dur-base)',
      }}>
        {iconLeft && <span style={{ color: focus ? 'var(--neon-300)' : 'var(--text-muted)', display: 'flex' }}>{iconLeft}</span>}
        <input
          id={inputId}
          type={type}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          style={{
            flex: 1, background: 'transparent', border: 'none', outline: 'none',
            color: 'var(--text-heading)', fontFamily: 'var(--font-body)', fontSize: 15,
            height: '100%',
          }}
          {...rest}
        />
      </div>
      {(hint || error) && (
        <span style={{ fontSize: 12, color: error ? 'var(--danger)' : 'var(--text-muted)' }}>{error || hint}</span>
      )}
    </div>
  );
}
