import { Smartphone, Wifi } from 'lucide-react';

const AppShowcase = () => {
    return (
        <section id="descargar" style={{ padding: '6rem 2rem', overflow: 'hidden', position: 'relative', borderTop: '1px solid var(--color-surface-hover)' }}>
            {/* Tech Background Grid for this section */}
            <div
                style={{
                    position: 'absolute',
                    top: 0, left: 0, right: 0, bottom: 0,
                    backgroundImage: 'radial-gradient(var(--color-surface-hover) 15%, transparent 16%)',
                    backgroundSize: '20px 20px',
                    opacity: 0.2,
                    zIndex: -1,
                }}
            />

            <div
                style={{
                    maxWidth: '1200px',
                    margin: '0 auto',
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '4rem',
                    flexWrap: 'wrap-reverse',
                }}
            >
                <div style={{ flex: '1 1 500px' }}>
                    <div style={{ display: 'flex', gap: '10px', marginBottom: '1rem', alignItems: 'center' }}>
                        <Wifi size={20} color="var(--color-secondary)" />
                        <span style={{ color: 'var(--color-secondary)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>CONNECTION_STABLE</span>
                    </div>
                    <h2 style={{ fontSize: '3rem', fontWeight: 800, lineHeight: 1.1, marginBottom: '1.5rem', fontFamily: 'var(--font-main)' }}>
                        <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text-muted)', fontSize: '1.5rem', display: 'block', marginBottom: '0.5rem' }}>// SYSTEM_READY</span>
                        Descarga nuestra <br />
                        <span style={{ color: 'var(--color-primary)', textShadow: '0 0 20px rgba(0,243,255,0.4)' }}>aplicacion.</span>
                    </h2>
                    <p style={{ fontSize: '1.1rem', color: 'var(--color-text-muted)', marginBottom: '2.5rem', fontFamily: 'var(--font-mono)', lineHeight: '1.8' }}>
                        Utiliza FEX en cualquier dispositivo.
                    </p>

                    <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                        <a
                            href="https://food-experience.vercel.app"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                padding: '1rem 2.5rem',
                                backgroundColor: 'var(--color-primary)',
                                color: '#000',
                                borderRadius: '0px',
                                textDecoration: 'none',
                                fontWeight: 700,
                                cursor: 'pointer',
                                fontFamily: 'var(--font-mono)',
                                transition: 'all 0.2s',
                                border: '1px solid var(--color-primary)',
                                boxShadow: '0 0 20px rgba(0, 243, 255, 0.2)',
                                clipPath: 'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = '#fff';
                                e.currentTarget.style.color = '#000';
                                e.currentTarget.style.transform = 'translateY(-2px)';
                                e.currentTarget.style.boxShadow = '0 0 30px rgba(0,243,255,0.6)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = 'var(--color-primary)';
                                e.currentTarget.style.color = '#000';
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 243, 255, 0.2)';
                            }}
                        >
                            <Smartphone size={20} /> INICIAR APP (PWA)
                        </a>
                    </div>
                </div>

                <div style={{ flex: '1 1 400px', display: 'flex', justifyContent: 'center' }}>
                    {/* Cyberpunk Phone Mockup */}
                    <div
                        style={{
                            width: '300px',
                            height: '600px',
                            backgroundColor: '#050505',
                            borderRadius: '20px',
                            border: '2px solid #333',
                            position: 'relative',
                            boxShadow: '0 0 50px rgba(0, 243, 255, 0.1)',
                            overflow: 'hidden',
                        }}
                    >
                        {/* Screen Content */}
                        <div
                            style={{
                                width: '100%',
                                height: '100%',
                                background: 'linear-gradient(to bottom, #0a0a0a, #050505)',
                                display: 'flex',
                                flexDirection: 'column',
                                position: 'relative',
                            }}
                        >
                            {/* Scanline overlay inside phone */}
                            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.1) 50%)', backgroundSize: '100% 4px', pointerEvents: 'none' }} />

                            {/* Header inside phone */}
                            <div style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #222' }}>
                                <div style={{ width: '40px', height: '4px', background: 'var(--color-primary)', borderRadius: '0px' }}></div>
                                <div style={{ fontSize: '0.7rem', color: 'var(--color-primary)', fontFamily: 'monospace' }}>SYS_READY</div>
                            </div>

                            {/* Fake App UI */}
                            <div style={{ padding: '20px' }}>
                                <div style={{ width: '70%', height: '20px', background: '#222', marginBottom: '30px', borderLeft: '3px solid var(--color-secondary)' }}></div>

                                {/* Cards */}
                                <div style={{ width: '100%', height: '140px', background: '#111', border: '1px solid #333', marginBottom: '20px', position: 'relative' }}>
                                    <div style={{ position: 'absolute', bottom: 10, right: 10, width: '20px', height: '20px', border: '1px solid var(--color-primary)', borderRadius: '50%' }}></div>
                                </div>
                                <div style={{ width: '100%', height: '140px', background: '#111', border: '1px solid #333', marginBottom: '20px' }}></div>
                            </div>

                            {/* Bottom Nav */}
                            <div
                                style={{
                                    marginTop: 'auto',
                                    height: '70px',
                                    background: '#080808',
                                    borderTop: '1px solid var(--color-primary)',
                                    display: 'flex',
                                    justifyContent: 'space-around',
                                    alignItems: 'center'
                                }}
                            >
                                {/* Glowing Nav Items */}
                                <div style={{ width: '20px', height: '20px', border: '1px solid #444' }}></div>
                                <div style={{ width: '40px', height: '40px', background: 'var(--color-primary)', boxShadow: '0 0 10px var(--color-primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <div style={{ width: '20px', height: '20px', background: '#000' }}></div>
                                </div>
                                <div style={{ width: '20px', height: '20px', border: '1px solid #444' }}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AppShowcase;
