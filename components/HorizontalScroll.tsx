'use client';

import { useRef } from 'react';

interface HorizontalScrollProps {
    children: React.ReactNode;
    title: string;
    icon?: string;
    showViewAll?: boolean;
    viewAllLink?: string;
}

export default function HorizontalScroll({
    children,
    title,
    icon,
    showViewAll = false,
    viewAllLink = '#',
}: HorizontalScrollProps) {
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const scrollAmount = scrollRef.current.offsetWidth * 0.8;
            scrollRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth',
            });
        }
    };

    return (
        <div className="section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">
                        {icon && <span className="icon">{icon}</span>}
                        {title}
                    </h2>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        {/* Scroll Buttons */}
                        <div style={{ display: 'flex', gap: '8px' }}>
                            <button
                                onClick={() => scroll('left')}
                                style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '50%',
                                    background: 'var(--bg-glass)',
                                    border: '1px solid var(--border-color)',
                                    color: 'var(--text-primary)',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    transition: 'all 0.2s ease',
                                }}
                                aria-label="Scroll left"
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M15 18l-6-6 6-6" />
                                </svg>
                            </button>
                            <button
                                onClick={() => scroll('right')}
                                style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '50%',
                                    background: 'var(--bg-glass)',
                                    border: '1px solid var(--border-color)',
                                    color: 'var(--text-primary)',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    transition: 'all 0.2s ease',
                                }}
                                aria-label="Scroll right"
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M9 18l6-6-6-6" />
                                </svg>
                            </button>
                        </div>

                        {showViewAll && (
                            <a href={viewAllLink} className="section-link">
                                ดูทั้งหมด
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                            </a>
                        )}
                    </div>
                </div>
            </div>

            <div
                ref={scrollRef}
                className="horizontal-scroll"
                style={{ paddingLeft: 'max(24px, calc((100vw - 1400px) / 2 + 24px))' }}
            >
                {children}
            </div>
        </div>
    );
}
