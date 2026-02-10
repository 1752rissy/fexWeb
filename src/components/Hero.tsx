import { ArrowRight } from 'lucide-react';

const Hero = () => {
    return (
        <section
            style={{
                position: 'relative',
                height: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                background: 'var(--color-bg)',
            }}
        >
            {/* Background Video/Image Overlay with Tech Grid */}
            <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                background: `radial-gradient(circle at center, rgba(0,0,0,0.4) 0%, var(--color-bg) 100%), url('https://images.unsplash.com/photo-1550989460-0adf9ea622e2?q=80&w=1974&auto=format&fit=crop')`, // More tech/dark food image
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                zIndex: 0,
                filter: 'contrast(1.2) grayscale(0.3) brightness(0.6)',
            }}></div>

            {/* Scanlines Effect */}
            <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))',
                backgroundSize: '100% 2px, 3px 100%',
                zIndex: 1,
                pointerEvents: 'none',
            }}></div>

            <div
                style={{
                    textAlign: 'center',
                    maxWidth: '900px',
                    padding: '2rem',
                    zIndex: 2,
                    position: 'relative',
                }}
            >




                <div
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '12px',
                        background: 'rgba(0, 243, 255, 0.05)',
                        padding: '8px 24px',
                        borderRadius: '0px',
                        marginBottom: '2rem',
                        border: '1px solid var(--color-primary)',
                        boxShadow: '0 0 15px rgba(0, 243, 255, 0.2)',
                        backdropFilter: 'blur(4px)'
                    }}
                >
                    <div style={{ width: '8px', height: '8px', background: 'var(--color-primary)', borderRadius: '50%', boxShadow: '0 0 10px var(--color-primary)' }}></div>
                    <span style={{
                        color: 'var(--color-primary)',
                        fontSize: '0.9rem',
                        fontWeight: 600,
                        fontFamily: 'var(--font-mono)',
                        letterSpacing: '2px',
                        textTransform: 'uppercase'
                    }}>
                        la siguiente generacion gastronomica
                    </span>
                </div>

                <h1
                    style={{
                        fontSize: 'clamp(2.5rem, 6vw, 5.5rem)',
                        fontWeight: 800,
                        lineHeight: 1,
                        marginBottom: '1.5rem',
                        color: '#fff',
                        fontFamily: 'var(--font-main)',
                        textTransform: 'uppercase',
                        letterSpacing: '-2px',
                        textShadow: '0 0 20px rgba(0,0,0,0.5)',
                    }}
                >
                    FOOD <br />
                    <span style={{
                        color: 'transparent',
                        WebkitTextStroke: '2px var(--color-primary)',
                        textShadow: '0 0 30px rgba(0,243,255,0.3)',
                        fontFamily: 'var(--font-mono)'
                    }}>
                        EXPERIENCE
                    </span>
                </h1>

                <p style={{ fontSize: '1.2rem', color: '#ccc', marginBottom: '3rem', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto', lineHeight: '1.6' }}>
                    <span style={{ color: 'var(--color-secondary)', fontFamily: 'var(--font-mono)' }}>&#62;&#62;</span> Innovación tecnológica para tu negocio. Potencia tus ventas como nunca de una forma totalmente distinta a la competencia.
                </p>


            </div>

            {/* Scroll Indicator */}
            <div style={{
                position: 'absolute',
                bottom: '40px',
                left: '50%',
                transform: 'translateX(-50%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '10px',
                zIndex: 2,
                opacity: 0.7
            }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--color-primary)' }}>SCROLL_DOWN</span>
                <ArrowRight size={20} color="var(--color-primary)" style={{ transform: 'rotate(90deg)' }} />
            </div>
        </section>
    );
};

export default Hero;
