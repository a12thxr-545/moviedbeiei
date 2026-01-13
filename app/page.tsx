import Image from 'next/image';
import Link from 'next/link';
import {
  getTrending,
  getPopularMovies,
  getPopularTVShows,
  getNowPlayingMovies,
  getTopRatedMovies,
  getImageUrl
} from '@/lib/tmdb';
import MovieCard from '@/components/MovieCard';
import FeaturedCard from '@/components/FeaturedCard';

interface MediaItem {
  id: number;
  title?: string;
  name?: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  release_date?: string;
  first_air_date?: string;
  media_type?: string;
  overview: string;
}

export default async function Home() {
  let trending: MediaItem[] = [];
  let featured: MediaItem | null = null;
  let movies: MediaItem[] = [];
  let tvShows: MediaItem[] = [];
  let nowPlaying: MediaItem[] = [];
  let topRated: MediaItem[] = [];

  try {
    const [trendingRes, moviesRes, tvRes, nowPlayingRes, topRatedRes] = await Promise.all([
      getTrending('all', 'day'),
      getPopularMovies(),
      getPopularTVShows(),
      getNowPlayingMovies(),
      getTopRatedMovies(),
    ]);

    trending = trendingRes.results.slice(0, 20) as MediaItem[];
    featured = trending[0] || null;
    movies = moviesRes.results.slice(0, 20) as MediaItem[];
    tvShows = tvRes.results.slice(0, 20) as MediaItem[];
    nowPlaying = nowPlayingRes.results.slice(0, 10) as MediaItem[];
    topRated = topRatedRes.results.slice(0, 10) as MediaItem[];
  } catch (e) {
    console.error('API Error:', e);
  }

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        {/* Animated Background */}
        <div className="hero-background">
          {featured?.backdrop_path && (
            <Image
              src={getImageUrl(featured.backdrop_path, 'original')}
              alt=""
              fill
              sizes="100vw"
              style={{ objectFit: 'cover', opacity: 0.2 }}
              priority
            />
          )}
        </div>

        <div className="hero-content">
          <div className="hero-badge">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            ค้นพบความบันเทิงไม่รู้จบ
          </div>

          <h1>
            ภาพยนตร์และซีรีส์<br />
            <span>มากกว่าล้านเรื่อง</span>
          </h1>

          <p className="hero-subtitle">
            ค้นหาภาพยนตร์ ซีรีส์ และคนดังที่คุณชื่นชอบ<br />
            พร้อมข้อมูลครบถ้วน เรตติ้ง และรีวิว
          </p>

          <form action="/search" className="search-bar">
            <input
              type="text"
              name="q"
              placeholder="ค้นหาหนัง ซีรีส์ หรือนักแสดง..."
            />
            <button type="submit">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
              ค้นหา
            </button>
          </form>

          {/* Quick Stats */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '48px',
              marginTop: '48px',
              flexWrap: 'wrap',
            }}
          >
            {[
              { value: '1M+', label: 'ภาพยนตร์' },
              { value: '200K+', label: 'ซีรีส์' },
              { value: '3M+', label: 'นักแสดง' },
            ].map((stat, i) => (
              <div
                key={i}
                style={{
                  textAlign: 'center',
                  animation: `fadeInUp 0.6s ease ${0.4 + i * 0.1}s forwards`,
                  opacity: 0,
                }}
              >
                <div
                  style={{
                    fontSize: '32px',
                    fontWeight: 700,
                    background: 'var(--gradient-primary)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {stat.value}
                </div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Content */}
      {featured && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <FeaturedCard item={featured} />
          </div>
        </section>
      )}

      {/* Trending Section */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              <span className="icon">🔥</span>
              กำลังมาแรงวันนี้
            </h2>
            <Link href="/search" className="section-link">
              ดูทั้งหมด
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div className="grid">
            {trending.slice(1, 13).map((item) => (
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
        </div>
      </section>

      {/* Now Playing Section */}
      <section className="section" style={{ background: 'rgba(0, 212, 170, 0.02)' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              <span className="icon">🎬</span>
              กำลังฉายในโรงภาพยนตร์
            </h2>
            <Link href="/movie" className="section-link">
              ดูทั้งหมด
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div
            className="horizontal-scroll"
            style={{
              display: 'flex',
              gap: '20px',
              overflowX: 'auto',
              padding: '10px 0 20px',
              margin: '0 -24px',
              paddingLeft: '24px',
              paddingRight: '24px',
            }}
          >
            {nowPlaying.map((movie) => (
              <div key={movie.id} style={{ flexShrink: 0, width: '180px' }}>
                <MovieCard
                  id={movie.id}
                  title={movie.title || ''}
                  posterPath={movie.poster_path}
                  voteAverage={movie.vote_average}
                  releaseDate={movie.release_date}
                  mediaType="movie"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Movies Section */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              <span className="icon">🎥</span>
              ภาพยนตร์ยอดนิยม
            </h2>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <div className="tab-toggle">
                <button className="active">ยอดนิยม</button>
                <button>Top Rated</button>
              </div>
              <Link href="/movie" className="section-link">
                ดูทั้งหมด
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
          <div className="grid">
            {movies.slice(0, 12).map((movie) => (
              <MovieCard
                key={movie.id}
                id={movie.id}
                title={movie.title || ''}
                posterPath={movie.poster_path}
                voteAverage={movie.vote_average}
                releaseDate={movie.release_date}
                mediaType="movie"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Popular TV Shows Section */}
      <section className="section" style={{ background: 'rgba(139, 92, 246, 0.02)' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              <span className="icon">📺</span>
              ซีรีส์ยอดนิยม
            </h2>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <div className="tab-toggle">
                <button className="active">ยอดนิยม</button>
                <button>กำลังออกอากาศ</button>
              </div>
              <Link href="/tv" className="section-link">
                ดูทั้งหมด
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
          <div className="grid">
            {tvShows.slice(0, 12).map((show) => (
              <MovieCard
                key={show.id}
                id={show.id}
                title={show.name || ''}
                posterPath={show.poster_path}
                voteAverage={show.vote_average}
                releaseDate={show.first_air_date}
                mediaType="tv"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Top Rated Section */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              <span className="icon">⭐</span>
              เรตติ้งสูงสุด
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
            {topRated.map((movie, index) => (
              <Link
                key={movie.id}
                href={`/movie/${movie.id}`}
                style={{
                  flexShrink: 0,
                  width: '300px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  padding: '16px',
                  background: 'var(--bg-glass)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  transition: 'all 0.2s ease',
                }}
              >
                <div
                  style={{
                    fontSize: '32px',
                    fontWeight: 800,
                    color: 'var(--primary)',
                    minWidth: '40px',
                  }}
                >
                  {index + 1}
                </div>
                <div
                  style={{
                    width: '60px',
                    height: '90px',
                    borderRadius: 'var(--radius-sm)',
                    overflow: 'hidden',
                    flexShrink: 0,
                  }}
                >
                  {movie.poster_path ? (
                    <Image
                      src={getImageUrl(movie.poster_path, 'w185')}
                      alt={movie.title || ''}
                      width={60}
                      height={90}
                      style={{ objectFit: 'cover' }}
                    />
                  ) : (
                    <div className="no-image">📽️</div>
                  )}
                </div>
                <div>
                  <p style={{ fontWeight: 600, marginBottom: '4px' }}>
                    {movie.title}
                  </p>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      color: '#f5c518',
                      fontSize: '14px',
                    }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                    {movie.vote_average.toFixed(1)}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="section"
        style={{
          background: 'linear-gradient(135deg, rgba(0, 212, 170, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
          textAlign: 'center',
          padding: '80px 0',
        }}
      >
        <div className="container">
          <h2
            style={{
              fontSize: 'clamp(28px, 4vw, 40px)',
              fontWeight: 700,
              marginBottom: '16px',
            }}
          >
            พร้อมค้นพบหนังใหม่?
          </h2>
          <p
            style={{
              color: 'var(--text-secondary)',
              marginBottom: '32px',
              maxWidth: '500px',
              marginLeft: 'auto',
              marginRight: 'auto',
            }}
          >
            ค้นหาภาพยนตร์และซีรีส์ที่ตรงใจคุณจากคลังข้อมูลหลายล้านเรื่อง
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/movie" className="btn btn-primary">
              สำรวจภาพยนตร์
            </Link>
            <Link href="/tv" className="btn btn-secondary">
              สำรวจซีรีส์
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
