'use client';

import Image from 'next/image';
import Link from 'next/link';
import { getImageUrl } from '@/lib/tmdb';

interface FeaturedMediaItem {
    id: number;
    title?: string;
    name?: string;
    overview: string;
    backdrop_path: string | null;
    vote_average: number;
    release_date?: string;
    first_air_date?: string;
    media_type?: string;
}

interface FeaturedCardProps {
    item: FeaturedMediaItem;
}

export default function FeaturedCard({ item }: FeaturedCardProps) {
    const title = item.title || item.name || '';
    const mediaType = item.media_type || 'movie';
    const date = item.release_date || item.first_air_date;
    const year = date ? new Date(date).getFullYear() : '';

    return (
        <div className="featured-card">
            <div className="featured-card-bg">
                {item.backdrop_path ? (
                    <Image
                        src={getImageUrl(item.backdrop_path, 'w1280')}
                        alt={title}
                        fill
                        sizes="100vw"
                        style={{ objectFit: 'cover' }}
                        priority
                    />
                ) : (
                    <div
                        style={{
                            width: '100%',
                            height: '100%',
                            background: 'linear-gradient(135deg, #1a1a2e, #0a0a0f)'
                        }}
                    />
                )}
            </div>

            <div className="featured-card-content">
                <div className="featured-card-badge">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                    </svg>
                    {mediaType === 'tv' ? 'ซีรีส์ยอดนิยม' : 'หนังยอดนิยม'}
                </div>

                <h2>
                    {title} {year && <span style={{ opacity: 0.6 }}>({year})</span>}
                </h2>

                <p>{item.overview || 'ไม่มีเรื่องย่อ'}</p>

                <div className="featured-card-actions">
                    <Link href={`/${mediaType}/${item.id}`} className="btn btn-primary">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M8 5v14l11-7z" />
                        </svg>
                        ดูรายละเอียด
                    </Link>
                    <button className="btn btn-secondary">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                        </svg>
                        บันทึก
                    </button>
                </div>
            </div>
        </div>
    );
}
