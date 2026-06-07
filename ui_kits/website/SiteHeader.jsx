// Linkar Service — site header / nav (UI-kit local component)
const { IconButton } = window.LinkarServiceDesignSystem_df2e03;

function SiteHeader({ active = 'inicio', onNav = () => {} }) {
  const links = [
    ['inicio', 'Inicio'],
    ['servicios', 'Servicios'],
    ['nosotros', 'Nosotros'],
    ['contacto', 'Contacto'],
  ];
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 20,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '14px 32px',
      background: 'rgba(10,4,16,0.72)', backdropFilter: 'blur(14px)',
      borderBottom: '1px solid var(--border-default)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <img src="../../assets/logos/linkar-lion-white.png" alt="Linkar" style={{ height: 38 }} />
        <div style={{ lineHeight: 1 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 16, color: 'var(--text-heading)', letterSpacing: '0.02em' }}>LINKAR SERVICE</div>
          <div style={{ fontFamily: 'var(--font-label)', fontSize: 9.5, letterSpacing: '0.22em', color: 'var(--neon-300)', marginTop: 3 }}>TECNOLOGÍA A SU ALCANCE</div>
        </div>
      </div>
      <nav style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        {links.map(([id, label]) => (
          <button key={id} onClick={() => onNav(id)} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: 600,
            padding: '8px 14px', borderRadius: 'var(--radius-pill)',
            color: active === id ? 'var(--neon-300)' : 'var(--text-body)',
            transition: 'color var(--dur-base)',
          }}>{label}</button>
        ))}
      </nav>
      <a href="https://wa.me/" target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
        <span style={{
          display: 'inline-flex', alignItems: 'center', gap: 8, height: 42, padding: '0 18px',
          borderRadius: 'var(--radius-pill)', background: 'var(--grad-neon)', color: '#fff',
          fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 14, boxShadow: 'var(--glow-neon-sm)',
        }}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15l-1.4 5 5.1-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1-1.4-1-2.6s.6-1.8.9-2.1c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.4.5c-.2.2-.3.4-.1.7.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.7-.9c.2-.3.4-.2.6-.1l1.9.9c.2.1.4.2.4.3.1.2.1.7-.1 1.3Z"/></svg>
          WhatsApp
        </span>
      </a>
    </header>
  );
}
window.SiteHeader = SiteHeader;
