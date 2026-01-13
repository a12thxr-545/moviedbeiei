'use client';

import Image from 'next/image';
import Link from 'next/link';
import { getImageUrl } from '@/lib/tmdb';

interface MovieCardProps {
    id: number;
    title: string;
    posterPath: string | null;
    voteAverage: number;
    releaseDate?: string;
    mediaType?: 'movie' | 'tv';
}

export default function MovieCard({
    id,
    title,
    posterPath,
    voteAverage,
    releaseDate,
    mediaType = 'movie',
}: MovieCardProps) {
    const rating = Math.round(voteAverage * 10);

    // Determine rating color
    const getRatingColor = () => {
        if (rating >= 70) return '#21d07a';
        if (rating >= 50) return '#d2d531';
        return '#db2360';
    };

    const ratingColor = getRatingColor();

    // Calculate stroke dasharray for circular progress
    const circumference = 2 * Math.PI * 17; // radius = 17
    const strokeDasharray = circumference;
    const strokeDashoffset = circumference - (rating / 100) * circumference;

    return (
        <Link href={`/${mediaType}/${id}`} className="card">
            <div className="card-poster">
                {posterPath ? (
                    <Image
                        src={getImageUrl(posterPath, 'w342')}
                        alt={title}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 200px"
                        style={{ objectFit: 'cover' }}
                    />
                ) : (
                    <div className="no-image">
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <rect x="2" y="2" width="20" height="20" rx="2" />
                            <circle cx="8.5" cy="8.5" r="1.5" />
                            <path d="M21 15l-5-5L5 21" />
                        </svg>
                    </div>
                )}

                {/* Play Button on Hover */}
                <button className="card-play-btn" aria-label="Play trailer">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z" />
                    </svg>
                </button>

                {/* Rating Circle */}
                <div className="rating-circle">
                    <svg viewBox="0 0 44 44" width="44" height="44">
                        <circle
                            className="rating-circle-bg"
                            cx="22"
                            cy="22"
                            r="20"
                        />
                        <circle
                            className="rating-circle-stroke"
                            cx="22"
                            cy="22"
                            r="17"
                            fill="none"
                            stroke={ratingColor}
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeDasharray={strokeDasharray}
                            strokeDashoffset={strokeDashoffset}
                            style={{
                                transform: 'rotate(-90deg)',
                                transformOrigin: 'center',
                                transition: 'stroke-dashoffset 0.5s ease'
                            }}
                        />
                    </svg>
                    <span className="rating-text" style={{ color: ratingColor }}>
                        {rating}<sup style={{ fontSize: '7px' }}>%</sup>
                    </span>
                </div>
            </div>

            <div className="card-content">
                <p className="card-title">{title}</p>
                {releaseDate && (
                    <p className="card-date">
                        {new Date(releaseDate).toLocaleDateString('th-TH', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                        })}
                    </p>
                )}
            </div>
        </Link>
    );
}
