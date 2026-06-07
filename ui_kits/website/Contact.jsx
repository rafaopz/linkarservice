// Linkar Service — contact / quote section with working form
const { Input, Button, Card, Tag, Badge } = window.LinkarServiceDesignSystem_df2e03;

function Contact() {
  const services = ['Cámaras', 'Cerco eléctrico', 'Computación', 'Redes'];
  const [picked, setPicked] = React.useState(['Cámaras']);
  const [sent, setSent] = React.useState(false);
  const toggle = (s) => setPicked((p) => p.includes(s) ? p.filter((x) => x !== s) : [...p, s]);

  return (
    <section style={{ padding: '88px 32px', background: 'var(--bg-base)' }}>
      <div style={{ maxWidth: 1080, margin: '0 auto', display: 'grid', gridTemplateColumns: '0.9fr 1.1fr', gap: 48, alignItems: 'center' }}>
        <div>
          <span style={{ fontFamily: 'var(--font-label)', fontSize: 13, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--neon-300)' }}>Contáctanos</span>
          <h2 style={{ margin: '14px 0 0', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 38, letterSpacing: '-0.02em', color: 'var(--text-heading)' }}>Solicita tu cotización gratis</h2>
          <p style={{ margin: '14px 0 28px', color: 'var(--text-body)', fontSize: 16, lineHeight: 1.6 }}>Cuéntanos qué necesitas y te respondemos el mismo día.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[[window.LkIcon.pin(), 'La Guaira · Caracas, Venezuela'], [window.LkIcon.phone(), '+58 412 000 0000'], [window.LkIcon.mail(), 'contacto@linkarservice.com']].map(([ic, t]) => (
              <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--text-body)', fontSize: 15 }}>
                <span style={{ color: 'var(--neon-300)', display: 'flex' }}>{ic}</span>{t}
              </div>
            ))}
          </div>
        </div>

        <Card hover={false} glow style={{ padding: 'var(--space-6)' }}>
          {sent ? (
            <div style={{ textAlign: 'center', padding: '28px 0' }}>
              <div style={{ width: 64, height: 64, margin: '0 auto 18px', borderRadius: '50%', background: 'rgba(47,217,138,0.14)', border: '1px solid var(--success)', color: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{window.LkIcon.check({ s: 30 })}</div>
              <h3 style={{ margin: 0, color: 'var(--text-heading)', fontFamily: 'var(--font-display)', fontSize: 24 }}>¡Solicitud enviada!</h3>
              <p style={{ color: 'var(--text-muted)', marginTop: 10 }}>Te contactaremos muy pronto.</p>
              <div style={{ marginTop: 20 }}><Button variant="outline" onClick={() => setSent(false)}>Enviar otra</Button></div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <Input label="Nombre" placeholder="Tu nombre" defaultValue="" />
                <Input label="Teléfono" placeholder="+58 ..." iconLeft={window.LkIcon.phone({ s: 16 })} />
              </div>
              <Input label="Correo" type="email" placeholder="tu@correo.com" iconLeft={window.LkIcon.mail({ s: 16 })} />
              <div>
                <div style={{ fontFamily: 'var(--font-label)', fontSize: 12, fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 10 }}>¿Qué servicio te interesa?</div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {services.map((s) => (
                    <Tag key={s} selected={picked.includes(s)} onClick={() => toggle(s)}>{s}</Tag>
                  ))}
                </div>
              </div>
              <Button variant="primary" size="lg" fullWidth iconRight={window.LkIcon.arrow()} onClick={() => setSent(true)}>Enviar solicitud</Button>
            </div>
          )}
        </Card>
      </div>
    </section>
  );
}
window.Contact = Contact;
