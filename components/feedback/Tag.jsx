import React from 'react';

/**
 * Linkar Service — Tag
 * Removable / selectable chip for filters and categories.
 */
export function Tag({ children, selected = false, onRemove = null, icon = null, style = {}, ...rest }) {
  return (
    <span
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '8px',
        padding: '7px 14px', borderRadius: 'var(--radius-sm)',
        background: selected ? 'var(--grad-neon)' : 'var(--surface-raised)',
        color: selected ? '#fff' : 'var(--text-body)',
        border: `1px solid ${selected ? 'transparent' : 'var(--border-default)'}`,
        fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 'var(--fw-semibold)',
        cursor: 'pointer', userSelect: 'none',
        transition: 'all var(--dur-base) var(--ease-out)',
        ...style,
      }}
      {...rest}
    >
      {icon}
      {children}
      {onRemove && (
        <span onClick={(e) => { e.stopPropagation(); onRemove(); }} style={{ display: 'inline-flex', opacity: 0.7 }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </span>
      )}
    </span>
  );
}
