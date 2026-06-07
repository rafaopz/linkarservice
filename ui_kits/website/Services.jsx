// Linkar Service — services section
const { ServiceCard, Badge } = window.LinkarServiceDesignSystem_df2e03;

function Services({ onNav = () => {} }) {
  const items = [
    { icon: window.LkIcon.camera(), title: 'Cámaras de seguridad', desc: 'CCTV HD/IP, DVR/NVR, visión nocturna y acceso remoto desde tu celular.', badge: <Badge tone="neon" glow>Popular</Badge> },
    { icon: window.LkIcon.fence(), title: 'Cerco eléctrico', desc: 'Perímetros disuasivos con central de alarma, sirena y respaldo de batería.' },
    { icon: window.LkIcon.computer(), title: 'Computación', desc: 'Venta, ensamblaje y mantenimiento de equipos. Formateo y reparación.' },
    { icon: window.LkIcon.network(), title: 'Redes', desc: 'Cableado estructurado, configuración de routers y Wi-Fi empresarial.' },
  ];
  return (
    <section style={{ padding: '88px 32px', background: 'var(--bg-base)' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <span style={{ fontFamily: 'var(--font-label)', fontSize: 13, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--neon-300)' }}>Nuestros servicios</span>
          <h2 style={{ margin: '14px 0 0', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 40, letterSpacing: '-0.02em', color: 'var(--text-heading)' }}>
            Soluciones integrales de tecnología
          </h2>
          <p style={{ margin: '14px auto 0', maxWidth: 560, color: 'var(--text-muted)', fontSize: 16, lineHeight: 1.6 }}>
            Un solo proveedor para proteger, conectar y equipar tu hogar o negocio.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
          {items.map((it) => (
            <ServiceCard key={it.title} icon={it.icon} title={it.title} description={it.desc} badge={it.badge} onClick={() => onNav('contacto')} style={{ cursor: 'pointer' }} />
          ))}
        </div>
      </div>
    </section>
  );
}
window.Services = Services;
