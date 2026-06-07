import React from 'react';
import { Card } from './Card.jsx';

/**
 * Linkar Service — ServiceCard
 * Brand product/service tile: neon icon medallion, title, description.
 * Built for the four core lines: cámaras, cerco eléctrico, computación, redes.
 */
export function ServiceCard({ icon, title, description, badge = null, style = {}, ...rest }) {
  return (
    <Card style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', ...style }} {...rest}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{
          width: 56, height: 56, borderRadius: 'var(--radius-md)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'rgba(237,30,151,0.12)',
          border: '1px solid var(--neon-500)',
          color: 'var(--neon-300)',
          boxShadow: 'var(--glow-neon-sm)',
        }}>
          {icon}
        </div>
        {badge}
      </div>
      <div>
        <h3 style={{
          margin: 0, fontFamily: 'var(--font-display)', fontSize: 'var(--fs-h4)',
          fontWeight: 'var(--fw-bold)', color: 'var(--text-heading)', letterSpacing: 'var(--ls-tight)',
        }}>{title}</h3>
        <p style={{
          margin: '8px 0 0', fontSize: 'var(--fs-body-sm)', lineHeight: 'var(--lh-normal)',
          color: 'var(--text-muted)',
        }}>{description}</p>
      </div>
    </Card>
  );
}
