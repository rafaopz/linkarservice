import React from 'react';

/**
 * Linkar Service — Switch
 * Toggle with neon-gradient "on" track.
 */
export function Switch({ checked = false, onChange = () => {}, disabled = false, label, style = {} }) {
  return (
    <label style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.5 : 1, ...style }}>
      <span
        onClick={() => !disabled && onChange(!checked)}
        style={{
          width: 46, height: 26, borderRadius: 'var(--radius-pill)',
          background: checked ? 'var(--grad-neon)' : 'var(--surface-active)',
          border: `1px solid ${checked ? 'transparent' : 'var(--border-strong)'}`,
          boxShadow: checked ? 'var(--glow-neon-sm)' : 'none',
          position: 'relative', transition: 'background var(--dur-base) var(--ease-out)',
          flex: 'none',
        }}
      >
        <span style={{
          position: 'absolute', top: 2, left: checked ? 22 : 2,
          width: 20, height: 20, borderRadius: '50%', background: '#fff',
          transition: 'left var(--dur-base) var(--ease-out)',
          boxShadow: '0 1px 3px rgba(0,0,0,0.4)',
        }} />
      </span>
      {label && <span style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--text-body)' }}>{label}</span>}
    </label>
  );
}
