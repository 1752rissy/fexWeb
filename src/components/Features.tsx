import { ChefHat, Award, TrendingUp, Smartphone } from 'lucide-react';

const Features = () => {
    const features = [
        {
            icon: <Award size={32} color="var(--color-primary)" />,
            title: 'Gamificación y Lealtad',
            description: 'Acumula puntos (XP) con cada pedido. Desbloquea niveles y accede a recompensas exclusivas.'
        },
        {
            icon: <TrendingUp size={32} color="var(--color-primary)" />,
            title: 'Potencia tus Ventas',
            description: 'Fideliza a tus clientes mediante sistemas de recompensas que incentivan la frecuencia de compra.'
        },
        {
            icon: <ChefHat size={32} color="var(--color-primary)" />,
            title: 'Gastronomía de Alto Nivel',
            description: 'Una selección curada de los mejores chefs y restaurantes, garantizando calidad en cada plato.'
        },
        {
            icon: <Smartphone size={32} color="var(--color-primary)" />,
            title: 'Experiencia Digital FEX',
            description: 'Tecnología y sabor unidos. Pedidos ágiles.'
        }
    ];

    return (
        <section id="como-funciona" style={{ padding: '6rem 2rem', position: 'relative' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
                    <h2
                        style={{
                            fontSize: '2.5rem',
                            fontWeight: 700,
                            color: 'var(--color-text)',
                            fontFamily: 'var(--font-mono)',
                            letterSpacing: '-1px',
                            display: 'inline-block',
                            borderBottom: '2px solid var(--color-primary)',
                            paddingBottom: '1rem'
                        }}
                    >
                        Ecosistema <span style={{ color: 'var(--color-primary)' }}>FEX</span>
                    </h2>
                </div>

                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '2rem',
                    }}
                >
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="tech-card"
                            style={{
                                backgroundColor: 'rgba(10, 10, 10, 0.6)',
                                border: '1px solid rgba(255, 255, 255, 0.05)',
                                padding: '2.5rem',
                                borderRadius: '0px',
                                position: 'relative',
                                overflow: 'hidden',
                                transition: 'all 0.3s ease',
                                cursor: 'crosshair',
                                clipPath: 'polygon(0 0, 100% 0, 100% 90%, 90% 100%, 0 100%)'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-5px)';
                                e.currentTarget.style.border = '1px solid var(--color-primary)';
                                e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 243, 255, 0.1)';
                                const iconBg = e.currentTarget.querySelector('.icon-bg') as HTMLElement;
                                if (iconBg) {
                                    iconBg.style.background = 'rgba(0, 243, 255, 0.2)';
                                    iconBg.style.boxShadow = '0 0 15px var(--color-primary)';
                                }
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.05)';
                                e.currentTarget.style.boxShadow = 'none';
                                const iconBg = e.currentTarget.querySelector('.icon-bg') as HTMLElement;
                                if (iconBg) {
                                    iconBg.style.background = 'rgba(255, 255, 255, 0.03)';
                                    iconBg.style.boxShadow = 'none';
                                }
                            }}
                        >
                            <div
                                className="icon-bg"
                                style={{
                                    backgroundColor: 'rgba(255, 255, 255, 0.03)',
                                    width: '60px',
                                    height: '60px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginBottom: '1.5rem',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    transition: 'all 0.3s'
                                }}
                            >
                                {feature.icon}
                            </div>
                            <h3 style={{
                                fontSize: '1.25rem',
                                fontWeight: 700,
                                marginBottom: '1rem',
                                color: 'var(--color-text)',
                                fontFamily: 'var(--font-mono)'
                            }}>
                                {feature.title}
                            </h3>
                            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', lineHeight: '1.7' }}>
                                {feature.description}
                            </p>

                            {/* Decorative Corner */}
                            <div style={{
                                position: 'absolute',
                                top: 0,
                                right: 0,
                                width: '20px',
                                height: '20px',
                                borderTop: '2px solid var(--color-primary)',
                                borderRight: '2px solid var(--color-primary)',
                                opacity: 0.5
                            }}></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
