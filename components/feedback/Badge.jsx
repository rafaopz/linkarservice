import React from 'react';

/**
 * Linkar Service — Badge
 * Small status/label pill. Use `tone` for semantic color, `glow` for neon emphasis.
 */
export function Badge({ children, tone = 'neutral', glow = false, dot = false, style = {} }) {
  const tones = {
    neutral: { bg: 'var(--surface-raised)', fg: 'var(--text-body)', bd: 'var(--border-strong)' },
    neon:    { bg: 'rgba(237,30,151,0.14)', fg: 'var(--neon-300)', bd: 'var(--neon-500)' },
    purple:  { bg: 'rgba(154,48,209,0.16)', fg: 'var(--purple-300)', bd: 'var(--purple-500)' },
    success: { bg: 'rgba(47,217,138,0.14)', fg: 'var(--success)', bd: 'var(--success)' },
    warning: { bg: 'rgba(255,178,46,0.14)', fg: 'var(--warning)', bd: 'var(--warning)' },
    danger:  { bg: 'rgba(255,77,106,0.14)', fg: 'var(--danger)', bd: 'var(--danger)' },
  };
  const t = tones[tone] || tones.neutral;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: '6px',
      padding: '4px 11px', borderRadius: 'var(--radius-pill)',
      background: t.bg, color: t.fg,
      border: `1px solid ${t.bd}`,
      fontFamily: 'var(--font-label)', fontSize: 12, fontWeight: 'var(--fw-bold)',
      letterSpacing: '0.04em', textTransform: 'uppercase', lineHeight: 1,
      boxShadow: glow ? 'var(--glow-neon-sm)' : 'none',
      ...style,
    }}>
      {dot && <span style={{ width: 6, height: 6, borderRadius: 999, background: t.fg }} />}
      {children}
    </span>
  );
}
