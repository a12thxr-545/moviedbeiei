import { NextRequest, NextResponse } from 'next/server';
import {
    getPopularMovies,
    getNowPlayingMovies,
    getUpcomingMovies,
    getTopRatedMovies,
    getMovieDetails,
    getMovieCredits,
    getMovieVideos,
    getSimilarMovies,
    discoverMovies,
} from '@/lib/tmdb';

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const action = searchParams.get('action') || 'popular';
    const id = searchParams.get('id');
    const page = parseInt(searchParams.get('page') || '1');

    try {
        let data;

        switch (action) {
            case 'popular':
                data = await getPopularMovies(page);
                break;
            case 'now_playing':
                data = await getNowPlayingMovies(page);
                break;
            case 'upcoming':
                data = await getUpcomingMovies(page);
                break;
            case 'top_rated':
                data = await getTopRatedMovies(page);
                break;
            case 'details':
                if (!id) {
                    return NextResponse.json({ error: 'Movie ID required' }, { status: 400 });
                }
                data = await getMovieDetails(parseInt(id));
                break;
            case 'credits':
                if (!id) {
                    return NextResponse.json({ error: 'Movie ID required' }, { status: 400 });
                }
                data = await getMovieCredits(parseInt(id));
                break;
            case 'videos':
                if (!id) {
                    return NextResponse.json({ error: 'Movie ID required' }, { status: 400 });
                }
                data = await getMovieVideos(parseInt(id));
                break;
            case 'similar':
                if (!id) {
                    return NextResponse.json({ error: 'Movie ID required' }, { status: 400 });
                }
                data = await getSimilarMovies(parseInt(id));
                break;
            case 'discover':
                const genre = searchParams.get('genre');
                const year = searchParams.get('year');
                const sortBy = searchParams.get('sort_by') || 'popularity.desc';
                data = await discoverMovies({
                    page,
                    sort_by: sortBy,
                    with_genres: genre || undefined,
                    year: year ? parseInt(year) : undefined,
                });
                break;
            default:
                data = await getPopularMovies(page);
        }

        return NextResponse.json(data);
    } catch (error) {
        console.error('Movies API error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch movie data' },
            { status: 500 }
        );
    }
}
