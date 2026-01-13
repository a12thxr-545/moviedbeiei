import Link from 'next/link';
import { searchMulti, getTrending } from '@/lib/tmdb';
import MovieCard from '@/components/MovieCard';

type FilterType = 'all' | 'movie' | 'tv';

interface MediaItem {
    id: number;
    title?: string;
    name?: string;
    poster_path: string | null;
    vote_average: number;
    release_date?: string;
    first_air_date?: string;
    media_type?: string;
}

export default async function SearchPage({
    searchParams
}: {
    searchParams: Promise<{ q?: string; filter?: string }>
}) {
    const params = await searchParams;
    const query = params.q || '';
    const filter = (params.filter || 'all') as FilterType;

    let results: MediaItem[] = [];
    let trending: MediaItem[] = [];

    if (query) {
        try {
            const res = await searchMulti(query);
            results = res.results.filter((r) => {
                const item = r as { media_type?: string };
                if (filter === 'all') {
                    return item.media_type === 'movie' || item.media_type === 'tv';
                }
                return item.media_type === filter;
            }) as MediaItem[];
        } catch (e) {
            console.error('Search error:', e);
        }
    } else {
        // Show trending when no search query
        try {
            const res = await getTrending('all', 'day');
            trending = res.results.slice(0, 12) as MediaItem[];
        } catch (e) {
            console.error('Trending error:', e);
        }
    }

    return (
        <div className="search-page">
            <div className="container">
                {/* Search Header */}
                <div className="search-header">
                    <h1>
                        {query ? (
                            <>ผลการค้นหา &quot;<span className="text-gradient">{query}</span>&quot;</>
                        ) : (
                            <>🔍 ค้นหาภาพยนตร์และซีรีส์</>
                        )}
                    </h1>

                    {/* Search Form */}
                    <form
                        action="/search"
                        className="search-bar"
                        style={{ marginTop: '24px', marginBottom: '32px' }}
                    >
                        <input
                            type="text"
                            name="q"
                            defaultValue={query}
                            placeholder="ค้นหาหนัง ซีรีส์ หรือนักแสดง..."
                            autoFocus
                        />
                        <button type="submit">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                <circle cx="11" cy="11" r="8" />
                                <path d="M21 21l-4.35-4.35" />
                            </svg>
                            ค้นหา
                        </button>
                    </form>

                    {/* Filter Chips */}
                    {query && (
                        <div className="search-filters">
                            {[
                                { key: 'all', label: 'ทั้งหมด', icon: '🎯' },
                                { key: 'movie', label: 'ภาพยนตร์', icon: '🎬' },
                                { key: 'tv', label: 'ซีรีส์', icon: '📺' },
                            ].map((item) => (
                                <Link
                                    key={item.key}
                                    href={`/search?q=${encodeURIComponent(query)}&filter=${item.key}`}
                                    className={`filter-chip ${filter === item.key ? 'active' : ''}`}
                                >
                                    {item.icon} {item.label}
                                </Link>
                            ))}
                        </div>
                    )}
                </div>

                {/* Results Count */}
                {query && (
                    <p
                        style={{
                            marginBottom: '24px',
                            color: 'var(--text-secondary)',
                            fontSize: '15px',
                        }}
                    >
                        พบ <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{results.length}</span> รายการ
                    </p>
                )}

                {/* Search Results or Trending */}
                {query ? (
                    results.length > 0 ? (
                        <div className="grid">
                            {results.map((item) => (
                                <MovieCard
                                    key={`${item.media_type}-${item.id}`}
                                    id={item.id}
                                    title={item.title || item.name || ''}
                                    posterPath={item.poster_path}
                                    voteAverage={item.vote_average}
                                    releaseDate={item.release_date || item.first_air_date}
                                    mediaType={item.media_type as 'movie' | 'tv'}
                                />
                            ))}
                        </div>
                    ) : (
                        <div
                            style={{
                                textAlign: 'center',
                                padding: '80px 20px',
                                background: 'var(--bg-glass)',
                                borderRadius: 'var(--radius-lg)',
                                border: '1px solid var(--border-color)',
                            }}
                        >
                            <div style={{ fontSize: '64px', marginBottom: '16px' }}>😔</div>
                            <h3 style={{ marginBottom: '8px' }}>ไม่พบผลการค้นหา</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>
                                ลองค้นหาด้วยคำอื่นดูนะ
                            </p>
                        </div>
                    )
                ) : (
                    <>
                        {/* Trending Section when no search */}
                        <div className="section-header" style={{ marginBottom: '24px' }}>
                            <h2 className="section-title">
                                <span className="icon">🔥</span>
                                กำลังมาแรง
                            </h2>
                        </div>
                        <div className="grid">
                            {trending.map((item) => (
                                <MovieCard
                                    key={item.id}
                                    id={item.id}
                                    title={item.title || item.name || ''}
                                    posterPath={item.poster_path}
                                    voteAverage={item.vote_average}
                                    releaseDate={item.release_date || item.first_air_date}
                                    mediaType={item.media_type as 'movie' | 'tv' || 'movie'}
                                />
                            ))}
                        </div>
                    </>
                )}

                {/* Quick Links */}
                <div
                    style={{
                        marginTop: '60px',
                        padding: '40px',
                        background: 'var(--bg-glass)',
                        borderRadius: 'var(--radius-lg)',
                        border: '1px solid var(--border-color)',
                        textAlign: 'center',
                    }}
                >
                    <h3 style={{ marginBottom: '20px' }}>สำรวจเพิ่มเติม</h3>
                    <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Link href="/movie" className="btn btn-secondary">
                            🎬 ภาพยนตร์ยอดนิยม
                        </Link>
                        <Link href="/tv" className="btn btn-secondary">
                            📺 ซีรีส์ยอดนิยม
                        </Link>
                        <Link href="/movie?category=top_rated" className="btn btn-secondary">
                            ⭐ เรตติ้งสูง
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
