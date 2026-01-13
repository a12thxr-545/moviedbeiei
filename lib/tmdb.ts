// TMDB API Configuration
const TMDB_API_KEY = process.env.TMDB_API_KEY || '';
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

export const IMAGE_SIZES = {
    poster: {
        small: 'w185',
        medium: 'w342',
        large: 'w500',
        original: 'original',
    },
    backdrop: {
        small: 'w300',
        medium: 'w780',
        large: 'w1280',
        original: 'original',
    },
    profile: {
        small: 'w45',
        medium: 'w185',
        large: 'h632',
        original: 'original',
    },
};

export function getImageUrl(path: string | null, size: string = 'w500'): string {
    if (!path) return '/no-image.svg';
    return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
}

async function tmdbFetch<T>(endpoint: string, params: Record<string, string> = {}): Promise<T> {
    const url = new URL(`${TMDB_BASE_URL}${endpoint}`);
    url.searchParams.append('api_key', TMDB_API_KEY);
    url.searchParams.append('language', 'th-TH');

    Object.entries(params).forEach(([key, value]) => {
        url.searchParams.append(key, value);
    });

    const response = await fetch(url.toString(), {
        next: { revalidate: 3600 }, // Cache for 1 hour
    });

    if (!response.ok) {
        throw new Error(`TMDB API Error: ${response.status}`);
    }

    return response.json();
}

// Types
export interface Movie {
    id: number;
    title: string;
    original_title: string;
    overview: string;
    poster_path: string | null;
    backdrop_path: string | null;
    release_date: string;
    vote_average: number;
    vote_count: number;
    popularity: number;
    genre_ids: number[];
    adult: boolean;
    original_language: string;
    video: boolean;
}

export interface TVShow {
    id: number;
    name: string;
    original_name: string;
    overview: string;
    poster_path: string | null;
    backdrop_path: string | null;
    first_air_date: string;
    vote_average: number;
    vote_count: number;
    popularity: number;
    genre_ids: number[];
    origin_country: string[];
    original_language: string;
}

export interface MovieDetails extends Movie {
    runtime: number;
    status: string;
    tagline: string;
    budget: number;
    revenue: number;
    homepage: string;
    imdb_id: string;
    production_companies: {
        id: number;
        name: string;
        logo_path: string | null;
        origin_country: string;
    }[];
    genres: { id: number; name: string }[];
    spoken_languages: { english_name: string; iso_639_1: string; name: string }[];
    production_countries: { iso_3166_1: string; name: string }[];
}

export interface TVShowDetails extends TVShow {
    episode_run_time: number[];
    status: string;
    tagline: string;
    number_of_episodes: number;
    number_of_seasons: number;
    homepage: string;
    genres: { id: number; name: string }[];
    created_by: { id: number; name: string; profile_path: string | null }[];
    networks: { id: number; name: string; logo_path: string | null; origin_country: string }[];
    seasons: {
        id: number;
        name: string;
        overview: string;
        poster_path: string | null;
        season_number: number;
        episode_count: number;
        air_date: string;
    }[];
}

export interface Person {
    id: number;
    name: string;
    profile_path: string | null;
    known_for_department: string;
    popularity: number;
    known_for: (Movie | TVShow)[];
}

export interface Cast {
    id: number;
    name: string;
    character: string;
    profile_path: string | null;
    order: number;
}

export interface Crew {
    id: number;
    name: string;
    job: string;
    department: string;
    profile_path: string | null;
}

export interface Video {
    id: string;
    key: string;
    name: string;
    site: string;
    type: string;
    official: boolean;
}

export interface PaginatedResponse<T> {
    page: number;
    results: T[];
    total_pages: number;
    total_results: number;
}

export interface Genre {
    id: number;
    name: string;
}

// API Functions
export async function getTrending(mediaType: 'movie' | 'tv' | 'all' = 'all', timeWindow: 'day' | 'week' = 'day') {
    return tmdbFetch<PaginatedResponse<Movie | TVShow>>(`/trending/${mediaType}/${timeWindow}`);
}

export async function getPopularMovies(page: number = 1) {
    return tmdbFetch<PaginatedResponse<Movie>>('/movie/popular', { page: String(page) });
}

export async function getNowPlayingMovies(page: number = 1) {
    return tmdbFetch<PaginatedResponse<Movie>>('/movie/now_playing', { page: String(page) });
}

export async function getUpcomingMovies(page: number = 1) {
    return tmdbFetch<PaginatedResponse<Movie>>('/movie/upcoming', { page: String(page) });
}

export async function getTopRatedMovies(page: number = 1) {
    return tmdbFetch<PaginatedResponse<Movie>>('/movie/top_rated', { page: String(page) });
}

export async function getMovieDetails(id: number) {
    return tmdbFetch<MovieDetails>(`/movie/${id}`);
}

export async function getMovieCredits(id: number) {
    return tmdbFetch<{ cast: Cast[]; crew: Crew[] }>(`/movie/${id}/credits`);
}

export async function getMovieVideos(id: number) {
    return tmdbFetch<{ results: Video[] }>(`/movie/${id}/videos`);
}

export async function getSimilarMovies(id: number) {
    return tmdbFetch<PaginatedResponse<Movie>>(`/movie/${id}/similar`);
}

export async function getPopularTVShows(page: number = 1) {
    return tmdbFetch<PaginatedResponse<TVShow>>('/tv/popular', { page: String(page) });
}

export async function getAiringTodayTVShows(page: number = 1) {
    return tmdbFetch<PaginatedResponse<TVShow>>('/tv/airing_today', { page: String(page) });
}

export async function getOnTheAirTVShows(page: number = 1) {
    return tmdbFetch<PaginatedResponse<TVShow>>('/tv/on_the_air', { page: String(page) });
}

export async function getTopRatedTVShows(page: number = 1) {
    return tmdbFetch<PaginatedResponse<TVShow>>('/tv/top_rated', { page: String(page) });
}

export async function getTVShowDetails(id: number) {
    return tmdbFetch<TVShowDetails>(`/tv/${id}`);
}

export async function getTVShowCredits(id: number) {
    return tmdbFetch<{ cast: Cast[]; crew: Crew[] }>(`/tv/${id}/credits`);
}

export async function getTVShowVideos(id: number) {
    return tmdbFetch<{ results: Video[] }>(`/tv/${id}/videos`);
}

export async function getSimilarTVShows(id: number) {
    return tmdbFetch<PaginatedResponse<TVShow>>(`/tv/${id}/similar`);
}

export async function searchMulti(query: string, page: number = 1) {
    return tmdbFetch<PaginatedResponse<Movie | TVShow | Person>>('/search/multi', {
        query,
        page: String(page),
    });
}

export async function searchMovies(query: string, page: number = 1) {
    return tmdbFetch<PaginatedResponse<Movie>>('/search/movie', {
        query,
        page: String(page),
    });
}

export async function searchTVShows(query: string, page: number = 1) {
    return tmdbFetch<PaginatedResponse<TVShow>>('/search/tv', {
        query,
        page: String(page),
    });
}

export async function getMovieGenres() {
    return tmdbFetch<{ genres: Genre[] }>('/genre/movie/list');
}

export async function getTVGenres() {
    return tmdbFetch<{ genres: Genre[] }>('/genre/tv/list');
}

export async function getPersonDetails(id: number) {
    return tmdbFetch<{
        id: number;
        name: string;
        biography: string;
        birthday: string | null;
        deathday: string | null;
        place_of_birth: string | null;
        profile_path: string | null;
        known_for_department: string;
        also_known_as: string[];
        homepage: string | null;
    }>(`/person/${id}`);
}

export async function getPersonCredits(id: number) {
    return tmdbFetch<{
        cast: (Movie | TVShow)[];
        crew: (Movie | TVShow)[];
    }>(`/person/${id}/combined_credits`);
}

export async function discoverMovies(params: {
    page?: number;
    sort_by?: string;
    with_genres?: string;
    year?: number;
    'vote_average.gte'?: number;
} = {}) {
    const queryParams: Record<string, string> = {};
    Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
            queryParams[key] = String(value);
        }
    });
    return tmdbFetch<PaginatedResponse<Movie>>('/discover/movie', queryParams);
}

export async function discoverTVShows(params: {
    page?: number;
    sort_by?: string;
    with_genres?: string;
    first_air_date_year?: number;
    'vote_average.gte'?: number;
} = {}) {
    const queryParams: Record<string, string> = {};
    Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
            queryParams[key] = String(value);
        }
    });
    return tmdbFetch<PaginatedResponse<TVShow>>('/discover/tv', queryParams);
}
