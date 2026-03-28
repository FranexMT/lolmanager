import { NextResponse } from 'next/server';

export async function GET(request, { params }) {
    const { region, riot } = await params; // await params in Next.js 15

    if (!region || !riot || riot.length === 0) {
        return NextResponse.json({ error: 'Invalid path' }, { status: 400 });
    }

    // region comes from [region], e.g. "americas", "la1"
    // riot comes from [...riot], e.g. ["riot", "account", "v1", ...]

    const path = riot.join('/');
    const targetUrl = `https://${region}.api.riotgames.com/${path}`;

    const searchParams = request.nextUrl.searchParams.toString();
    const finalUrl = searchParams ? `${targetUrl}?${searchParams}` : targetUrl;

    // Forward Riot Token Header
    const riotToken = process.env.RIOT_API_KEY || request.headers.get('X-Riot-Token');

    try {
        const res = await fetch(finalUrl, {
            headers: {
                'X-Riot-Token': riotToken || '',
                'Content-Type': 'application/json'
            }
        });

        if (!res.ok) {
            return NextResponse.json(await res.json(), { status: res.status });
        }

        const data = await res.json();
        return NextResponse.json(data);

    } catch (error) {
        console.error('Proxy Error:', error);
        return NextResponse.json({ error: 'Proxy failed' }, { status: 500 });
    }
}
