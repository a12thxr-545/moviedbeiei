import { NextRequest, NextResponse } from 'next/server';
import { getTrending } from '@/lib/tmdb';

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const mediaType = (searchParams.get('type') as 'movie' | 'tv' | 'all') || 'all';
    const timeWindow = (searchParams.get('time') as 'day' | 'week') || 'day';

    try {
        const data = await getTrending(mediaType, timeWindow);
        return NextResponse.json(data);
    } catch (error) {
        console.error('Trending API error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch trending data' },
            { status: 500 }
        );
    }
}
