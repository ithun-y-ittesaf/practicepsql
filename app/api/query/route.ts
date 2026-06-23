import { NextResponse } from 'next/server';
import {
  bootstrapPostgres,
  isPostgresConfigured,
  resetPostgresSchema,
  runPostgresQuery,
} from '@/app/lib/postgres';

export const runtime = 'nodejs';

type QueryRequest = {
  sql?: string;
  action?: 'query' | 'reset';
};

export async function GET() {
  return NextResponse.json({
    ready: isPostgresConfigured(),
    provider: 'postgres',
  });
}

export async function POST(request: Request) {
  if (!isPostgresConfigured()) {
    return NextResponse.json(
      {
        ready: false,
        provider: 'sqlite',
        results: [],
        error: 'DATABASE_URL is not configured',
        rowsAffected: 0,
        notices: [],
      },
      { status: 503 }
    );
  }

  const body = (await request.json()) as QueryRequest;

  if (body.action === 'reset') {
    const response = await resetPostgresSchema();
    return NextResponse.json(response);
  }

  if (body.sql === undefined) {
    return NextResponse.json(
      {
        ready: true,
        provider: 'postgres',
        results: [],
        error: 'sql is required',
        rowsAffected: 0,
        notices: [],
      },
      { status: 400 }
    );
  }

  await bootstrapPostgres();
  const response = await runPostgresQuery(body.sql);
  return NextResponse.json(response, { status: response.error ? 400 : 200 });
}