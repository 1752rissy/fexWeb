import { Instagram, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer style={{ backgroundColor: '#020202', padding: '4rem 2rem', color: '#888', borderTop: '1px solid #111' }}>
            <div
                style={{
                    maxWidth: '1200px',
                    margin: '0 auto',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '3rem'
                }}
            >
                {/* Brand */}
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem' }}>
                        <img src="/images/logo.png" alt="Logo" style={{ height: '32px', opacity: 0.8, filter: 'grayscale(100%)' }} />
                        <span style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff', fontFamily: 'var(--font-mono)' }}>FEX_OS</span>
                    </div>
                    <p style={{ marginBottom: '1.5rem', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', lineHeight: '1.6' }}>
                        Revolucionamos la industria gastronómica uniendo tecnología y sabor. Potenciamos marcas y fidelizamos clientes a través de un ecosistema digital único y gamificado.
                    </p>

                </div>

                {/* Contact */}
                <div style={{ flex: 2 }}>
                    <h4 style={{ color: 'var(--color-primary)', fontSize: '1rem', marginBottom: '1.5rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>Comm_Link</h4>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontFamily: 'var(--font-mono)', fontSize: '0.9rem' }}>
                        <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                            <Phone size={14} color="var(--color-primary)" />
                            <span>2972401911 - Marcos Regla (Account Executive)</span>
                        </li>
                        <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                            <Phone size={14} color="var(--color-primary)" />
                            <span>2996052287 - Andres Gutierrez (Chief Technology Officer)</span>
                        </li>
                        <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                            <Phone size={14} color="var(--color-primary)" />
                            <span>2994273574 - Florencia Zerda (Chief Marketing Officer)</span>
                        </li>
                        <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                            <MapPin size={14} color="var(--color-primary)" />
                            <span>Beato Roque Gonzalez 868 - Edificio puerta Real piso 9 A</span>
                        </li>
                        <li style={{ display: 'flex', gap: '10px', alignItems: 'center', marginTop: '1rem' }}>
                            <a
                                href="https://www.instagram.com/food.experiencenqn?igsh=MW41bmhycTVtaTYyMA%3D%3D&utm_source=qr"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#fff', textDecoration: 'none', transition: 'opacity 0.2s' }}
                                onMouseEnter={(e) => e.currentTarget.style.opacity = '0.7'}
                                onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                            >
                                <Instagram size={20} color="#fff" /> Seguir en Instagram
                            </a>
                        </li>
                    </ul>
                </div>
            </div>

            <div
                style={{
                    borderTop: '1px solid #111',
                    marginTop: '4rem',
                    paddingTop: '2rem',
                    textAlign: 'center',
                    fontSize: '0.8rem',
                    fontFamily: 'var(--font-mono)',
                    color: '#444'
                }}
            >
                &copy; {new Date().getFullYear()} Food Experience OS. All Systems Operational.
                <div style={{ marginTop: '5px' }}>
                    Desarrollado por <a href="#" style={{ color: 'var(--color-primary)', textDecoration: 'none' }}>APPSTRACCION</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
