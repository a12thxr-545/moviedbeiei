import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
    getTVShowDetails,
    getTVShowCredits,
    getTVShowVideos,
    getSimilarTVShows,
    getImageUrl
} from '@/lib/tmdb';
import MovieCard from '@/components/MovieCard';

export default async function TVDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    interface TVShowData {
        id: number;
        name: string;
        original_name: string;
        overview: string;
        poster_path: string | null;
        backdrop_path: string | null;
        first_air_date: string;
        vote_average: number;
        vote_count: number;
        number_of_seasons: number;
        number_of_episodes: number;
        episode_run_time: number[];
        tagline: string;
        status: string;
        genres: { id: number; name: string }[];
        networks: { id: number; name: string; logo_path: string | null }[];
        created_by: { id: number; name: string; profile_path: string | null }[];
        seasons: {
            id: number;
            name: string;
            season_number: number;
            episode_count: number;
            poster_path: string | null;
            air_date: string;
        }[];
    }

    interface CastMember {
        id: number;
        name: string;
        character: string;
        profile_path: string | null;
    }

    interface Video {
        key: string;
        name: string;
        site: string;
        type: string;
    }

    interface SimilarShow {
        id: number;
        name: string;
        poster_path: string | null;
        vote_average: number;
        first_air_date: string;
    }

    let show: TVShowData;
    let credits: { cast: CastMember[] };
    let videos: { results: Video[] };
    let similar: { results: SimilarShow[] };

    try {
        [show, credits, videos, similar] = await Promise.all([
            getTVShowDetails(parseInt(id)),
            getTVShowCredits(parseInt(id)),
            getTVShowVideos(parseInt(id)),
            getSimilarTVShows(parseInt(id)),
        ]) as [TVShowData, { cast: CastMember[] }, { results: Video[] }, { results: SimilarShow[] }];
    } catch {
        notFound();
    }

    const rating = Math.round(show.vote_average * 10);
    const trailer = videos.results.find(v => v.type === 'Trailer' && v.site === 'YouTube');
    const year = show.first_air_date ? new Date(show.first_air_date).getFullYear() : '';
    const runtime = show.episode_run_time[0] || 0;

    return (
        <>
            {/* Hero Section with Backdrop */}
            <section className="movie-hero">
                <div className="movie-hero-backdrop">
                    {show.backdrop_path ? (
                        <Image
                            src={getImageUrl(show.backdrop_path, 'original')}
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
                                {show.poster_path ? (
                                    <Image
                                        src={getImageUrl(show.poster_path, 'w500')}
                                        alt={show.name}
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
                                {show.name}
                                {year && <span className="movie-title-year"> ({year})</span>}
                            </h1>

                            <div className="movie-meta">
                                {show.first_air_date && (
                                    <span className="movie-meta-item">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                            <line x1="16" y1="2" x2="16" y2="6" />
                                            <line x1="8" y1="2" x2="8" y2="6" />
                                            <line x1="3" y1="10" x2="21" y2="10" />
                                        </svg>
                                        {new Date(show.first_air_date).toLocaleDateString('th-TH', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric',
                                        })}
                                    </span>
                                )}

                                {runtime > 0 && (
                                    <span className="movie-meta-item">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <circle cx="12" cy="12" r="10" />
                                            <polyline points="12 6 12 12 16 14" />
                                        </svg>
                                        {runtime} นาที/ตอน
                                    </span>
                                )}

                                <div className="movie-rating-large">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                    </svg>
                                    {rating}%
                                    <span style={{ color: 'var(--text-muted)', fontWeight: 400, fontSize: '13px' }}>
                                        ({show.vote_count.toLocaleString()} votes)
                                    </span>
                                </div>
                            </div>

                            {/* Genres */}
                            <div className="movie-genres">
                                {show.genres.map(genre => (
                                    <span key={genre.id} className="movie-genre">
                                        {genre.name}
                                    </span>
                                ))}
                            </div>

                            {/* Tagline */}
                            {show.tagline && (
                                <p className="movie-tagline">"{show.tagline}"</p>
                            )}

                            {/* Overview */}
                            <h3 className="movie-overview-title">เรื่องย่อ</h3>
                            <p className="movie-overview">
                                {show.overview || 'ไม่มีเรื่องย่อภาษาไทย'}
                            </p>

                            {/* Created By */}
                            {show.created_by.length > 0 && (
                                <div
                                    style={{
                                        display: 'grid',
                                        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                                        gap: '20px',
                                        marginTop: '24px',
                                    }}
                                >
                                    {show.created_by.map((creator) => (
                                        <div key={creator.id}>
                                            <p style={{ fontWeight: 600, marginBottom: '4px' }}>{creator.name}</p>
                                            <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>ผู้สร้าง</p>
                                        </div>
                                    ))}
                                </div>
                            )}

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
                            <div className="stat-icon">📺</div>
                            <div className="stat-value">{show.number_of_seasons}</div>
                            <div className="stat-label">ซีซั่น</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-icon">🎬</div>
                            <div className="stat-value">{show.number_of_episodes}</div>
                            <div className="stat-label">ตอน</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-icon">📡</div>
                            <div className="stat-value">{show.status}</div>
                            <div className="stat-label">สถานะ</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-icon">📺</div>
                            <div className="stat-value">
                                {show.networks[0]?.name || '-'}
                            </div>
                            <div className="stat-label">ช่อง</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Seasons */}
            {show.seasons.length > 0 && (
                <section className="section" style={{ background: 'rgba(0, 212, 170, 0.02)' }}>
                    <div className="container">
                        <div className="section-header">
                            <h2 className="section-title">
                                <span className="icon">📚</span>
                                ซีซั่นทั้งหมด
                            </h2>
                        </div>
                        <div
                            style={{
                                display: 'flex',
                                gap: '20px',
                                overflowX: 'auto',
                                padding: '10px 0 20px',
                            }}
                        >
                            {show.seasons.filter(s => s.season_number > 0).map((season) => (
                                <div
                                    key={season.id}
                                    style={{
                                        flexShrink: 0,
                                        width: '160px',
                                        background: 'var(--bg-glass)',
                                        border: '1px solid var(--border-color)',
                                        borderRadius: 'var(--radius-md)',
                                        overflow: 'hidden',
                                    }}
                                >
                                    <div style={{ aspectRatio: '2/3', position: 'relative' }}>
                                        {season.poster_path ? (
                                            <Image
                                                src={getImageUrl(season.poster_path, 'w342')}
                                                alt={season.name}
                                                fill
                                                sizes="160px"
                                                style={{ objectFit: 'cover' }}
                                            />
                                        ) : (
                                            <div
                                                className="no-image"
                                                style={{ height: '100%' }}
                                            >
                                                📺
                                            </div>
                                        )}
                                    </div>
                                    <div style={{ padding: '12px' }}>
                                        <p style={{ fontWeight: 600, fontSize: '14px', marginBottom: '4px' }}>
                                            {season.name}
                                        </p>
                                        <p style={{ color: 'var(--text-muted)', fontSize: '12px' }}>
                                            {season.episode_count} ตอน
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Cast */}
            {credits.cast.length > 0 && (
                <section className="section">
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

            {/* Similar Shows */}
            {similar.results.length > 0 && (
                <section className="section" style={{ background: 'rgba(139, 92, 246, 0.02)' }}>
                    <div className="container">
                        <div className="section-header">
                            <h2 className="section-title">
                                <span className="icon">📺</span>
                                ซีรีส์ที่คล้ายกัน
                            </h2>
                        </div>
                        <div className="grid">
                            {similar.results.slice(0, 6).map((s) => (
                                <MovieCard
                                    key={s.id}
                                    id={s.id}
                                    title={s.name}
                                    posterPath={s.poster_path}
                                    voteAverage={s.vote_average}
                                    releaseDate={s.first_air_date}
                                    mediaType="tv"
                                />
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </>
    );
}
