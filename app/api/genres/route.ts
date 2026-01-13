import { NextResponse } from 'next/server';
import { getMovieGenres, getTVGenres } from '@/lib/tmdb';

export async function GET() {
    try {
        const [movieGenres, tvGenres] = await Promise.all([
            getMovieGenres(),
            getTVGenres(),
        ]);

        return NextResponse.json({
            movie: movieGenres.genres,
            tv: tvGenres.genres,
        });
    } catch (error) {
        console.error('Genres API error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch genres' },
            { status: 500 }
        );
    }
}
