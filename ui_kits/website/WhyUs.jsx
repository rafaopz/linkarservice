// Linkar Service — "why us" feature band
function WhyUs() {
  const feats = [
    { icon: window.LkIcon.shield(), title: 'Instalación certificada', desc: 'Técnicos capacitados y equipos de marcas líderes como Hikvision.' },
    { icon: window.LkIcon.clock(), title: 'Monitoreo 24/7', desc: 'Tus cámaras y alarmas vigiladas todo el día, todos los días.' },
    { icon: window.LkIcon.wrench(), title: 'Soporte cercano', desc: 'Atención y mantenimiento en La Guaira y Caracas cuando lo necesites.' },
  ];
  return (
    <section style={{ padding: '80px 32px', position: 'relative', overflow: 'hidden', background: 'var(--bg-page)' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(../../assets/imagery/bg-neon-purple.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.28 }} />
      <div style={{ position: 'relative', maxWidth: 1180, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }}>
        {feats.map((f) => (
          <div key={f.title} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ width: 52, height: 52, borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--surface-card)', border: '1px solid var(--neon-500)', color: 'var(--neon-300)', boxShadow: 'var(--glow-neon-sm)' }}>{f.icon}</div>
            <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 20, color: 'var(--text-heading)' }}>{f.title}</h3>
            <p style={{ margin: 0, color: 'var(--text-body)', fontSize: 15, lineHeight: 1.6 }}>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
window.WhyUs = WhyUs;
