import { NextRequest, NextResponse } from 'next/server';
import { searchMulti, searchMovies, searchTVShows } from '@/lib/tmdb';

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get('q') || searchParams.get('query');
    const type = searchParams.get('type') || 'multi';
    const page = parseInt(searchParams.get('page') || '1');

    if (!query) {
        return NextResponse.json(
            { error: 'Search query required' },
            { status: 400 }
        );
    }

    try {
        let data;

        switch (type) {
            case 'movie':
                data = await searchMovies(query, page);
                break;
            case 'tv':
                data = await searchTVShows(query, page);
                break;
            case 'multi':
            default:
                data = await searchMulti(query, page);
        }

        return NextResponse.json(data);
    } catch (error) {
        console.error('Search API error:', error);
        return NextResponse.json(
            { error: 'Search failed' },
            { status: 500 }
        );
    }
}
