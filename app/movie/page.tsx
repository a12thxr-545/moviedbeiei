import Link from 'next/link';
import { getPopularMovies, getNowPlayingMovies, getTopRatedMovies, getUpcomingMovies } from '@/lib/tmdb';
import MovieCard from '@/components/MovieCard';

type Category = 'popular' | 'now_playing' | 'top_rated' | 'upcoming';

const categories: { key: Category; label: string; icon: string }[] = [
    { key: 'popular', label: 'ยอดนิยม', icon: '🔥' },
    { key: 'now_playing', label: 'กำลังฉาย', icon: '🎬' },
    { key: 'top_rated', label: 'เรตติ้งสูง', icon: '⭐' },
    { key: 'upcoming', label: 'เร็วๆ นี้', icon: '📅' },
];

async function getMoviesByCategory(category: Category, page: number) {
    switch (category) {
        case 'now_playing':
            return getNowPlayingMovies(page);
        case 'top_rated':
            return getTopRatedMovies(page);
        case 'upcoming':
            return getUpcomingMovies(page);
        default:
            return getPopularMovies(page);
    }
}

export default async function MoviePage({
    searchParams
}: {
    searchParams: Promise<{ page?: string; category?: string }>
}) {
    const params = await searchParams;
    const page = parseInt(params.page || '1');
    const category = (params.category || 'popular') as Category;

    let movies: { id: number; title: string; poster_path: string | null; vote_average: number; release_date: string }[] = [];
    let totalPages = 1;

    try {
        const res = await getMoviesByCategory(category, page);
        movies = res.results;
        totalPages = Math.min(res.total_pages, 500);
    } catch (e) {
        console.error('Error:', e);
    }

    const currentCategory = categories.find(c => c.key === category) || categories[0];

    return (
        <div className="search-page">
            <div className="container">
                {/* Header */}
                <div
                    style={{
                        textAlign: 'center',
                        padding: '40px 0 32px',
                    }}
                >
                    <h1
                        style={{
                            fontSize: 'clamp(32px, 5vw, 48px)',
                            fontWeight: 700,
                            marginBottom: '16px',
                        }}
                    >
                        <span style={{ marginRight: '12px' }}>{currentCategory.icon}</span>
                        ภาพยนตร์{currentCategory.label}
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto' }}>
                        ค้นพบภาพยนตร์ที่ดีที่สุดจากทั่วโลก
                    </p>
                </div>

                {/* Category Filters */}
                <div className="search-filters" style={{ marginBottom: '40px' }}>
                    {categories.map((cat) => (
                        <Link
                            key={cat.key}
                            href={`/movie?category=${cat.key}`}
                            className={`filter-chip ${category === cat.key ? 'active' : ''}`}
                        >
                            {cat.icon} {cat.label}
                        </Link>
                    ))}
                </div>

                {/* Results */}
                <div className="grid">
                    {movies.map((movie) => (
                        <MovieCard
                            key={movie.id}
                            id={movie.id}
                            title={movie.title}
                            posterPath={movie.poster_path}
                            voteAverage={movie.vote_average}
                            releaseDate={movie.release_date}
                            mediaType="movie"
                        />
                    ))}
                </div>

                {/* Pagination */}
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: '16px',
                        marginTop: '48px',
                        flexWrap: 'wrap',
                    }}
                >
                    {page > 1 && (
                        <Link
                            href={`/movie?category=${category}&page=${page - 1}`}
                            className="btn btn-secondary"
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M15 18l-6-6 6-6" />
                            </svg>
                            ก่อนหน้า
                        </Link>
                    )}

                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '10px 20px',
                            background: 'var(--bg-glass)',
                            border: '1px solid var(--border-color)',
                            borderRadius: 'var(--radius-full)',
                        }}
                    >
                        <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{page}</span>
                        <span style={{ color: 'var(--text-muted)' }}>/</span>
                        <span style={{ color: 'var(--text-muted)' }}>{totalPages}</span>
                    </div>

                    {page < totalPages && (
                        <Link
                            href={`/movie?category=${category}&page=${page + 1}`}
                            className="btn btn-primary"
                        >
                            ถัดไป
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M9 18l6-6-6-6" />
                            </svg>
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
}
