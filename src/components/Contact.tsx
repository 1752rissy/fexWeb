import { MessageCircle } from 'lucide-react';

const Contact = () => {
    return (
        <section
            style={{
                padding: '4rem 2rem',
                backgroundColor: '#0a0a0a',
                borderTop: '1px solid #111',
                borderBottom: '1px solid #111',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden'
            }}
        >
            {/* Background Grid Effect */}
            <div
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundImage: 'linear-gradient(rgba(0, 243, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 243, 255, 0.03) 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                    pointerEvents: 'none'
                }}
            />

            <div style={{ position: 'relative', zIndex: 1, maxWidth: '800px', margin: '0 auto' }}>
                <h2
                    style={{
                        fontSize: '2rem',
                        color: '#fff',
                        marginBottom: '1rem',
                        fontFamily: 'var(--font-mono)'
                    }}
                >
                    ¿Necesitas más información?
                </h2>
                <p
                    style={{
                        color: '#888',
                        marginBottom: '2rem',
                        fontSize: '1.1rem',
                        fontFamily: 'var(--font-mono)',
                        lineHeight: '1.6'
                    }}
                >
                    Déjanos tus datos o contáctanos directamente para descubrir cómo FEX puede transformar tu negocio.
                </p>

                <a
                    href="https://wa.me/5492972401911"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '1rem 2.5rem',
                        backgroundColor: '#25D366', // WhatsApp Green
                        color: '#000',
                        textDecoration: 'none',
                        fontWeight: 700,
                        fontFamily: 'var(--font-mono)',
                        textTransform: 'uppercase',
                        clipPath: 'polygon(10% 0, 100% 0, 100% 70%, 90% 100%, 0 100%, 0 30%)',
                        transition: 'all 0.3s',
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#fff';
                        e.currentTarget.style.boxShadow = '0 0 20px #25D366';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '#25D366';
                        e.currentTarget.style.boxShadow = 'none';
                    }}
                >
                    <MessageCircle size={20} /> Contactar por WhatsApp
                </a>
            </div>
        </section>
    );
};

export default Contact;
