import { useState, useEffect } from 'react';
import { Menu } from 'lucide-react';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 1000,
                padding: '1rem 2rem',
                transition: 'all 0.3s ease',
                backgroundColor: isScrolled ? 'rgba(5, 5, 5, 0.8)' : 'transparent',
                backdropFilter: 'blur(12px)',
                borderBottom: isScrolled ? '1px solid rgba(0, 243, 255, 0.3)' : '1px solid transparent',
                boxShadow: isScrolled ? '0 0 20px rgba(0, 243, 255, 0.1)' : 'none',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
            }}
        >
            <div className="logo-container" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img src="/images/logo.png" alt="Food Experience Logo" style={{ height: '60px', filter: 'drop-shadow(0 0 5px rgba(255, 140, 0, 0.5))' }} />
                <span style={{
                    fontWeight: 700,
                    fontSize: '1.5rem',
                    color: 'var(--color-text)',
                    fontFamily: 'var(--font-mono)',
                    letterSpacing: '-0.5px'
                }}>
                    FEX<span style={{ color: 'var(--color-primary)' }}>_OS</span>
                </span>
            </div>

            {/* Desktop Links */}
            <div className="desktop-links" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                {['Inicio', 'Descargar'].map((item) => (
                    <a
                        key={item}
                        href={`#${item.toLowerCase().replace(' ', '-')}`}
                        style={{
                            color: 'var(--color-text)',
                            fontWeight: 500,
                            fontSize: '0.9rem',
                            cursor: 'pointer',
                            fontFamily: 'var(--font-mono)',
                            textTransform: 'uppercase',
                            letterSpacing: '1px',
                            opacity: 0.8,
                            transition: 'all 0.2s',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.color = 'var(--color-primary)';
                            e.currentTarget.style.opacity = '1';
                            e.currentTarget.style.textShadow = '0 0 10px var(--color-primary)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.color = 'var(--color-text)';
                            e.currentTarget.style.opacity = '0.8';
                            e.currentTarget.style.textShadow = 'none';
                        }}
                    >
                        {item}
                    </a>
                ))}
                <button
                    style={{
                        backgroundColor: 'transparent',
                        color: 'var(--color-primary)',
                        border: '1px solid var(--color-primary)',
                        padding: '0.6rem 1.5rem',
                        borderRadius: '0px', // Angular/Tech look
                        fontWeight: 600,
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        fontFamily: 'var(--font-mono)',
                        textTransform: 'uppercase',
                        position: 'relative',
                        overflow: 'hidden',
                        boxShadow: '0 0 10px rgba(0, 243, 255, 0.2)',
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = 'rgba(0, 243, 255, 0.1)';
                        e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 243, 255, 0.4)';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.boxShadow = '0 0 10px rgba(0, 243, 255, 0.2)';
                        e.currentTarget.style.transform = 'translateY(0)';
                    }}
                >
                    System.Start()
                </button>
            </div>

            {/* Mobile Menu Icon */}
            <div className="mobile-toggle" style={{ display: 'none' }}>
                <Menu color="var(--color-primary)" />
            </div>

            <style>{`
        @media (max-width: 768px) {
          .desktop-links {
            display: none !important;
          }
          .mobile-toggle {
            display: block !important;
          }
        }
      `}</style>
        </nav>
    );
};

export default Navbar;
