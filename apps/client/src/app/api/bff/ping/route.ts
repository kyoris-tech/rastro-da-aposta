import { NextResponse } from 'next/server';
import { backendUnavailable } from '@/lib/http/bff-response';
import { backendFetch } from '@/lib/http/backend-client';

export async function GET() {
  try {
    const response = await backendFetch('/v1/ping');
    return NextResponse.json(await response.json(), { status: response.status });
  } catch {
    return backendUnavailable();
  }
}
