import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
    getMovieDetails,
    getMovieCredits,
    getMovieVideos,
    getSimilarMovies,
    getImageUrl
} from '@/lib/tmdb';
import MovieCard from '@/components/MovieCard';

function formatRuntime(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}ชม. ${mins}นาที`;
}

function formatCurrency(amount: number): string {
    if (amount === 0) return '-';
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0,
    }).format(amount);
}

export default async function MovieDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    interface MovieData {
        id: number;
        title: string;
        original_title: string;
        overview: string;
        poster_path: string | null;
        backdrop_path: string | null;
        release_date: string;
        vote_average: number;
        vote_count: number;
        runtime: number;
        tagline: string;
        genres: { id: number; name: string }[];
        budget: number;
        revenue: number;
        status: string;
        spoken_languages: { english_name: string }[];
        production_companies: { id: number; name: string; logo_path: string | null }[];
    }

    interface CastMember {
        id: number;
        name: string;
        character: string;
        profile_path: string | null;
    }

    interface CrewMember {
        id: number;
        name: string;
        job: string;
        department: string;
    }

    interface Video {
        key: string;
        name: string;
        site: string;
        type: string;
    }

    interface SimilarMovie {
        id: number;
        title: string;
        poster_path: string | null;
        vote_average: number;
        release_date: string;
    }

    let movie: MovieData;
    let credits: { cast: CastMember[]; crew: CrewMember[] };
    let videos: { results: Video[] };
    let similar: { results: SimilarMovie[] };

    try {
        [movie, credits, videos, similar] = await Promise.all([
            getMovieDetails(parseInt(id)),
            getMovieCredits(parseInt(id)),
            getMovieVideos(parseInt(id)),
            getSimilarMovies(parseInt(id)),
        ]) as [MovieData, { cast: CastMember[]; crew: CrewMember[] }, { results: Video[] }, { results: SimilarMovie[] }];
    } catch {
        notFound();
    }

    const rating = Math.round(movie.vote_average * 10);
    const trailer = videos.results.find(v => v.type === 'Trailer' && v.site === 'YouTube');
    const director = credits.crew.find(c => c.job === 'Director');
    const writers = credits.crew.filter(c => c.department === 'Writing').slice(0, 3);
    const year = movie.release_date ? new Date(movie.release_date).getFullYear() : '';

    return (
        <>
            {/* Hero Section with Backdrop */}
            <section className="movie-hero">
                <div className="movie-hero-backdrop">
                    {movie.backdrop_path ? (
                        <Image
                            src={getImageUrl(movie.backdrop_path, 'original')}
                            alt=""
                            fill
                            sizes="100vw"
                            style={{ objectFit: 'cover' }}
                            priority
                        />
                    ) : (
                        <div style={{ width: '100%', height: '100%', background: 'var(--bg-secondary)' }} />
                    )}
                </div>

                <div className="container">
                    <div className="movie-hero-content">
                        {/* Poster */}
                        <div className="movie-poster-container">
                            <div className="movie-poster">
                                {movie.poster_path ? (
                                    <Image
                                        src={getImageUrl(movie.poster_path, 'w500')}
                                        alt={movie.title}
                                        fill
                                        sizes="300px"
                                        style={{ objectFit: 'cover' }}
                                        priority
                                    />
                                ) : (
                                    <div className="no-image" style={{ aspectRatio: '2/3' }}>
                                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                                            <rect x="2" y="2" width="20" height="20" rx="2" />
                                            <circle cx="8.5" cy="8.5" r="1.5" />
                                            <path d="M21 15l-5-5L5 21" />
                                        </svg>
                                    </div>
                                )}
                                {trailer && (
                                    <a
                                        href={`https://www.youtube.com/watch?v=${trailer.key}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="movie-poster-play"
                                    >
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M8 5v14l11-7z" />
                                        </svg>
                                    </a>
                                )}
                            </div>
                        </div>

                        {/* Info */}
                        <div className="movie-info">
                            <h1 className="movie-title">
                                {movie.title}
                                {year && <span className="movie-title-year"> ({year})</span>}
                            </h1>

                            <div className="movie-meta">
                                {movie.release_date && (
                                    <span className="movie-meta-item">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                            <line x1="16" y1="2" x2="16" y2="6" />
                                            <line x1="8" y1="2" x2="8" y2="6" />
                                            <line x1="3" y1="10" x2="21" y2="10" />
                                        </svg>
                                        {new Date(movie.release_date).toLocaleDateString('th-TH', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric',
                                        })}
                                    </span>
                                )}

                                {movie.runtime > 0 && (
                                    <span className="movie-meta-item">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <circle cx="12" cy="12" r="10" />
                                            <polyline points="12 6 12 12 16 14" />
                                        </svg>
                                        {formatRuntime(movie.runtime)}
                                    </span>
                                )}

                                <div className="movie-rating-large">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                    </svg>
                                    {rating}%
                                    <span style={{ color: 'var(--text-muted)', fontWeight: 400, fontSize: '13px' }}>
                                        ({movie.vote_count.toLocaleString()} votes)
                                    </span>
                                </div>
                            </div>

                            {/* Genres */}
                            <div className="movie-genres">
                                {movie.genres.map(genre => (
                                    <span key={genre.id} className="movie-genre">
                                        {genre.name}
                                    </span>
                                ))}
                            </div>

                            {/* Tagline */}
                            {movie.tagline && (
                                <p className="movie-tagline">"{movie.tagline}"</p>
                            )}

                            {/* Overview */}
                            <h3 className="movie-overview-title">เรื่องย่อ</h3>
                            <p className="movie-overview">
                                {movie.overview || 'ไม่มีเรื่องย่อภาษาไทย'}
                            </p>

                            {/* Crew */}
                            <div
                                style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                                    gap: '20px',
                                    marginTop: '24px',
                                }}
                            >
                                {director && (
                                    <div>
                                        <p style={{ fontWeight: 600, marginBottom: '4px' }}>{director.name}</p>
                                        <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>ผู้กำกับ</p>
                                    </div>
                                )}
                                {writers.map((writer, i) => (
                                    <div key={i}>
                                        <p style={{ fontWeight: 600, marginBottom: '4px' }}>{writer.name}</p>
                                        <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>{writer.job}</p>
                                    </div>
                                ))}
                            </div>

                            {/* Action Buttons */}
                            <div className="movie-actions">
                                {trailer && (
                                    <a
                                        href={`https://www.youtube.com/watch?v=${trailer.key}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-primary"
                                    >
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M8 5v14l11-7z" />
                                        </svg>
                                        ดูตัวอย่าง
                                    </a>
                                )}
                                <button className="btn btn-secondary">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                                    </svg>
                                    บันทึก
                                </button>
                                <button className="btn btn-secondary btn-icon">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="section">
                <div className="container">
                    <div className="stats-grid">
                        <div className="stat-card">
                            <div className="stat-icon">💰</div>
                            <div className="stat-value">{formatCurrency(movie.budget)}</div>
                            <div className="stat-label">งบประมาณ</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-icon">📊</div>
                            <div className="stat-value">{formatCurrency(movie.revenue)}</div>
                            <div className="stat-label">รายได้</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-icon">🎬</div>
                            <div className="stat-value">{movie.status}</div>
                            <div className="stat-label">สถานะ</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-icon">🌍</div>
                            <div className="stat-value">
                                {movie.spoken_languages[0]?.english_name || '-'}
                            </div>
                            <div className="stat-label">ภาษา</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Cast */}
            {credits.cast.length > 0 && (
                <section className="section" style={{ background: 'rgba(0, 212, 170, 0.02)' }}>
                    <div className="container">
                        <div className="section-header">
                            <h2 className="section-title">
                                <span className="icon">👥</span>
                                นักแสดงหลัก
                            </h2>
                        </div>
                        <div
                            style={{
                                display: 'flex',
                                gap: '24px',
                                overflowX: 'auto',
                                padding: '10px 0 20px',
                            }}
                        >
                            {credits.cast.slice(0, 15).map((actor) => (
                                <Link
                                    key={actor.id}
                                    href={`/person/${actor.id}`}
                                    className="cast-card"
                                >
                                    <div className="cast-avatar">
                                        {actor.profile_path ? (
                                            <Image
                                                src={getImageUrl(actor.profile_path, 'w185')}
                                                alt={actor.name}
                                                width={120}
                                                height={120}
                                                style={{ objectFit: 'cover' }}
                                            />
                                        ) : (
                                            <div
                                                style={{
                                                    width: '100%',
                                                    height: '100%',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    fontSize: '40px',
                                                    background: 'var(--bg-tertiary)',
                                                }}
                                            >
                                                👤
                                            </div>
                                        )}
                                    </div>
                                    <p className="cast-name">{actor.name}</p>
                                    <p className="cast-character">{actor.character}</p>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Production Companies */}
            {movie.production_companies.length > 0 && (
                <section className="section">
                    <div className="container">
                        <div className="section-header">
                            <h2 className="section-title">
                                <span className="icon">🏢</span>
                                บริษัทผู้สร้าง
                            </h2>
                        </div>
                        <div
                            style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                gap: '24px',
                                alignItems: 'center',
                            }}
                        >
                            {movie.production_companies.map((company) => (
                                <div
                                    key={company.id}
                                    style={{
                                        padding: '20px 28px',
                                        background: 'var(--bg-glass)',
                                        border: '1px solid var(--border-color)',
                                        borderRadius: 'var(--radius-md)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '16px',
                                    }}
                                >
                                    {company.logo_path ? (
                                        <Image
                                            src={getImageUrl(company.logo_path, 'w185')}
                                            alt={company.name}
                                            width={60}
                                            height={30}
                                            style={{
                                                objectFit: 'contain',
                                                filter: 'brightness(0) invert(1)',
                                            }}
                                        />
                                    ) : (
                                        <span style={{ color: 'var(--text-secondary)' }}>
                                            {company.name}
                                        </span>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Similar Movies */}
            {similar.results.length > 0 && (
                <section className="section" style={{ background: 'rgba(139, 92, 246, 0.02)' }}>
                    <div className="container">
                        <div className="section-header">
                            <h2 className="section-title">
                                <span className="icon">🎥</span>
                                หนังที่คล้ายกัน
                            </h2>
                        </div>
                        <div className="grid">
                            {similar.results.slice(0, 6).map((m) => (
                                <MovieCard
                                    key={m.id}
                                    id={m.id}
                                    title={m.title}
                                    posterPath={m.poster_path}
                                    voteAverage={m.vote_average}
                                    releaseDate={m.release_date}
                                    mediaType="movie"
                                />
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </>
    );
}
