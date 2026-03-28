import { kv } from '@vercel/kv';
import { NextResponse } from 'next/server';

export async function GET(request) {
    try {
        const profile = request.headers.get('profile'); // User ID or Identifier
        const code = request.headers.get('code'); // Auth Code

        if (!profile || !code) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const key = `user:${profile}:${code}:accounts`;
        const accounts = await kv.get(key);

        return NextResponse.json(accounts || []);
    } catch (error) {
        console.error('KV Get Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function POST(request) {
    try {
        const profile = request.headers.get('profile');
        const code = request.headers.get('code');

        if (!profile || !code) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await request.json();
        const accounts = body.accounts;

        const key = `user:${profile}:${code}:accounts`;
        await kv.set(key, accounts);

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('KV Set Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
