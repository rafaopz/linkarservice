// Linkar Service — hero section
const { Button, Badge } = window.LinkarServiceDesignSystem_df2e03;

function Hero({ onNav = () => {} }) {
  return (
    <section style={{
      position: 'relative', overflow: 'hidden',
      padding: '88px 32px 96px',
      background: 'radial-gradient(120% 90% at 78% 10%, rgba(154,48,209,0.28), transparent 55%), radial-gradient(90% 80% at 12% 90%, rgba(237,30,151,0.22), transparent 50%), var(--bg-page)',
    }}>
      {/* faint circuit grid */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.5, pointerEvents: 'none',
        backgroundImage: 'linear-gradient(var(--border-subtle) 1px, transparent 1px), linear-gradient(90deg, var(--border-subtle) 1px, transparent 1px)',
        backgroundSize: '46px 46px',
        maskImage: 'radial-gradient(circle at 50% 40%, black, transparent 80%)',
      }} />
      <div style={{ position: 'relative', maxWidth: 1180, margin: '0 auto', display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: 48, alignItems: 'center' }}>
        <div>
          <Badge tone="neon" glow dot>Seguridad &amp; Tecnología · La Guaira · Caracas</Badge>
          <h1 style={{
            margin: '20px 0 0', fontFamily: 'var(--font-display)', fontWeight: 800,
            fontSize: 60, lineHeight: 1.02, letterSpacing: '-0.02em', color: 'var(--text-heading)',
          }}>
            Protegemos lo que<br /><span style={{ color: 'var(--neon-500)' }}>más importa</span>
          </h1>
          <p style={{ margin: '22px 0 0', fontSize: 18, lineHeight: 1.6, color: 'var(--text-body)', maxWidth: 520 }}>
            Cámaras de seguridad, cerco eléctrico, redes y computación. Instalación
            profesional y soporte técnico a su alcance.
          </p>
          <div style={{ display: 'flex', gap: 14, marginTop: 32 }}>
            <Button variant="primary" size="lg" onClick={() => onNav('contacto')}>Solicitar cotización</Button>
            <Button variant="outline" size="lg" onClick={() => onNav('servicios')}>Ver servicios</Button>
          </div>
          <div style={{ display: 'flex', gap: 40, marginTop: 44 }}>
            {[['+500', 'Instalaciones'], ['24/7', 'Monitoreo'], ['10+', 'Años de experiencia']].map(([n, l]) => (
              <div key={l}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 30, color: 'var(--neon-300)' }}>{n}</div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ position: 'relative' }}>
          <div style={{
            position: 'absolute', inset: '-8% -6%', borderRadius: 28,
            background: 'var(--grad-neon)', filter: 'blur(60px)', opacity: 0.35,
          }} />
          <div style={{
            position: 'relative', borderRadius: 'var(--radius-xl)', overflow: 'hidden',
            border: '1px solid var(--border-strong)', boxShadow: 'var(--shadow-lg)',
          }}>
            <img src="../../assets/imagery/ad-products.jpg" alt="Productos Linkar" style={{ width: '100%', display: 'block' }} />
          </div>
        </div>
      </div>
    </section>
  );
}
window.Hero = Hero;
