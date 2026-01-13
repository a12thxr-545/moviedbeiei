import { NextRequest, NextResponse } from 'next/server';
import { getPersonDetails, getPersonCredits } from '@/lib/tmdb';

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get('id');
    const action = searchParams.get('action') || 'details';

    if (!id) {
        return NextResponse.json(
            { error: 'Person ID required' },
            { status: 400 }
        );
    }

    try {
        let data;

        switch (action) {
            case 'details':
                data = await getPersonDetails(parseInt(id));
                break;
            case 'credits':
                data = await getPersonCredits(parseInt(id));
                break;
            case 'full':
                const [details, credits] = await Promise.all([
                    getPersonDetails(parseInt(id)),
                    getPersonCredits(parseInt(id)),
                ]);
                data = { ...details, credits };
                break;
            default:
                data = await getPersonDetails(parseInt(id));
        }

        return NextResponse.json(data);
    } catch (error) {
        console.error('Person API error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch person data' },
            { status: 500 }
        );
    }
}
