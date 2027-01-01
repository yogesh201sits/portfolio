import type { NextRequest } from 'next/server';
import {
  getContributionsSnapshot,
  queryContributions,
} from '@/lib/github-contributions';

export async function GET(request: NextRequest) {
  // Read request-time query parameters outside try/catch so Cache Components prerender bail-outs stay clean.
  const searchParams = request.nextUrl.searchParams;
  const org = searchParams.get('org');
  const search = searchParams.get('q') ?? searchParams.get('search');
  const sort = searchParams.get('sort');
  const page = searchParams.get('page');
  const pageSize = searchParams.get('pageSize') ?? searchParams.get('limit');

  try {
    const { snapshot, stale } = await getContributionsSnapshot();
    const payload = queryContributions(snapshot, stale, {
      org,
      search,
      sort,
      page,
      pageSize,
    });

    return Response.json(payload, {
      headers: {
        'Cache-Control': stale
          ? 'public, s-maxage=60, stale-while-revalidate=3600'
          : 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    });
  } catch (error) {
    const message =
      error instanceof Error && error.message
        ? error.message
        : 'Unable to fetch GitHub contributions';
    const isRateLimit =
      typeof error === 'object' &&
      error !== null &&
      'rateLimited' in error &&
      Boolean((error as { rateLimited?: boolean }).rateLimited);

    return Response.json(
      {
        error: message,
        retryable: true,
      },
      { status: isRateLimit ? 429 : 502 }
    );
  }
}
