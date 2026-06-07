// Linkar Service — footer
function SiteFooter() {
  return (
    <footer style={{ background: 'var(--ink-900)', borderTop: '1px solid var(--border-default)', padding: '48px 32px 32px' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 28 }}>
        <div style={{ maxWidth: 320 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
            <img src="../../assets/logos/linkar-lion-white.png" alt="Linkar" style={{ height: 40 }} />
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 15, color: 'var(--text-heading)' }}>LINKAR SERVICE</div>
              <div style={{ fontFamily: 'var(--font-label)', fontSize: 9, letterSpacing: '0.2em', color: 'var(--neon-300)', marginTop: 2 }}>TECNOLOGÍA A SU ALCANCE</div>
            </div>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.6, margin: 0 }}>Profesionales en cámaras de seguridad, cerco eléctrico, computación y redes en La Guaira y Caracas.</p>
        </div>
        <div style={{ display: 'flex', gap: 64 }}>
          <div>
            <div style={{ fontFamily: 'var(--font-label)', fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 14 }}>Servicios</div>
            {['Cámaras', 'Cerco eléctrico', 'Computación', 'Redes'].map((s) => (
              <div key={s} style={{ color: 'var(--text-body)', fontSize: 14, marginBottom: 9 }}>{s}</div>
            ))}
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-label)', fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 14 }}>Contacto</div>
            {['+58 412 000 0000', 'contacto@linkarservice.com', 'La Guaira · Caracas'].map((s) => (
              <div key={s} style={{ color: 'var(--text-body)', fontSize: 14, marginBottom: 9 }}>{s}</div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ maxWidth: 1180, margin: '32px auto 0', paddingTop: 20, borderTop: '1px solid var(--border-subtle)', color: 'var(--text-disabled)', fontSize: 12.5, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
        <span>© 2026 Linkar Service. Todos los derechos reservados.</span>
        <span style={{ fontFamily: 'var(--font-mono)' }}>#LaGuaira #Caracas</span>
      </div>
    </footer>
  );
}
window.SiteFooter = SiteFooter;
