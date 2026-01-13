import { NextRequest, NextResponse } from 'next/server';
import {
    getPopularTVShows,
    getAiringTodayTVShows,
    getOnTheAirTVShows,
    getTopRatedTVShows,
    getTVShowDetails,
    getTVShowCredits,
    getTVShowVideos,
    getSimilarTVShows,
    discoverTVShows,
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
                data = await getPopularTVShows(page);
                break;
            case 'airing_today':
                data = await getAiringTodayTVShows(page);
                break;
            case 'on_the_air':
                data = await getOnTheAirTVShows(page);
                break;
            case 'top_rated':
                data = await getTopRatedTVShows(page);
                break;
            case 'details':
                if (!id) {
                    return NextResponse.json({ error: 'TV Show ID required' }, { status: 400 });
                }
                data = await getTVShowDetails(parseInt(id));
                break;
            case 'credits':
                if (!id) {
                    return NextResponse.json({ error: 'TV Show ID required' }, { status: 400 });
                }
                data = await getTVShowCredits(parseInt(id));
                break;
            case 'videos':
                if (!id) {
                    return NextResponse.json({ error: 'TV Show ID required' }, { status: 400 });
                }
                data = await getTVShowVideos(parseInt(id));
                break;
            case 'similar':
                if (!id) {
                    return NextResponse.json({ error: 'TV Show ID required' }, { status: 400 });
                }
                data = await getSimilarTVShows(parseInt(id));
                break;
            case 'discover':
                const genre = searchParams.get('genre');
                const year = searchParams.get('year');
                const sortBy = searchParams.get('sort_by') || 'popularity.desc';
                data = await discoverTVShows({
                    page,
                    sort_by: sortBy,
                    with_genres: genre || undefined,
                    first_air_date_year: year ? parseInt(year) : undefined,
                });
                break;
            default:
                data = await getPopularTVShows(page);
        }

        return NextResponse.json(data);
    } catch (error) {
        console.error('TV API error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch TV show data' },
            { status: 500 }
        );
    }
}
