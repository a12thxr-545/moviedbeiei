'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function Navbar() {
    const pathname = usePathname();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
        }
    };

    const navLinks = [
        { href: '/', label: 'หน้าแรก', icon: '🏠' },
        { href: '/movie', label: 'ภาพยนตร์', icon: '🎬' },
        { href: '/tv', label: 'ซีรีส์', icon: '📺' },
    ];

    return (
        <>
            <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
                <div className="container navbar-content">
                    {/* Logo */}
                    <Link href="/" className="navbar-logo">
                        <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="16" cy="16" r="15" stroke="currentColor" strokeWidth="2" />
                            <path d="M12 10L22 16L12 22V10Z" fill="currentColor" />
                        </svg>
                        <span>TMDB</span>
                    </Link>

                    {/* Navigation Links */}
                    <div className="navbar-nav">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={pathname === link.href ? 'active' : ''}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* Search */}
                    <div className="navbar-search">
                        <form onSubmit={handleSearch} className="navbar-search-input">
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <circle cx="11" cy="11" r="8" />
                                <path d="M21 21l-4.35-4.35" />
                            </svg>
                            <input
                                type="text"
                                placeholder="ค้นหาหนัง, ซีรีส์..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </form>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="navbar-menu-btn"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? (
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M18 6L6 18M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        )}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div
                    className="mobile-menu-overlay"
                    style={{
                        position: 'fixed',
                        inset: 0,
                        background: 'rgba(10, 10, 15, 0.98)',
                        zIndex: 999,
                        paddingTop: 'var(--nav-height)',
                        animation: 'fadeIn 0.2s ease',
                    }}
                >
                    <div className="container" style={{ paddingTop: '40px' }}>
                        {/* Mobile Search */}
                        <form
                            onSubmit={(e) => {
                                handleSearch(e);
                                setIsMobileMenuOpen(false);
                            }}
                            style={{
                                display: 'flex',
                                background: 'var(--bg-glass)',
                                border: '1px solid var(--border-color)',
                                borderRadius: 'var(--radius-lg)',
                                padding: '4px',
                                marginBottom: '32px',
                            }}
                        >
                            <input
                                type="text"
                                placeholder="ค้นหาหนัง, ซีรีส์..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                style={{
                                    flex: 1,
                                    background: 'transparent',
                                    border: 'none',
                                    padding: '16px',
                                    color: 'var(--text-primary)',
                                    fontSize: '16px',
                                    outline: 'none',
                                }}
                            />
                            <button
                                type="submit"
                                style={{
                                    padding: '16px 24px',
                                    background: 'var(--gradient-primary)',
                                    border: 'none',
                                    borderRadius: 'var(--radius-md)',
                                    color: '#000',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                }}
                            >
                                ค้นหา
                            </button>
                        </form>

                        {/* Mobile Nav Links */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '16px',
                                        padding: '20px',
                                        background: pathname === link.href
                                            ? 'rgba(0, 212, 170, 0.1)'
                                            : 'var(--bg-glass)',
                                        border: '1px solid var(--border-color)',
                                        borderRadius: 'var(--radius-md)',
                                        color: pathname === link.href
                                            ? 'var(--primary)'
                                            : 'var(--text-primary)',
                                        fontSize: '18px',
                                        fontWeight: 500,
                                        transition: 'all 0.2s ease',
                                    }}
                                >
                                    <span style={{ fontSize: '24px' }}>{link.icon}</span>
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            <style jsx>{`
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
            `}</style>
        </>
    );
}
