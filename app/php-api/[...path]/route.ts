
import { NextRequest, NextResponse } from 'next/server';

async function proxy(
  request: NextRequest,
  path: string[]
) {
  const baseUrl =
    process.env.PHP_API_BASE_URL ||
    'http://127.0.0.1:8000';

  const target = new URL(
    `/api/${path.map(encodeURIComponent).join('/')}`,
    baseUrl
  );

  try {
    const response = await fetch(target, {
      method: request.method,

      headers: {
        'Content-Type':
          request.headers.get('content-type') ||
          'application/json',

        cookie: request.headers.get('cookie') || '',
        authorization:
          request.headers.get('authorization') || '',
      },

      body: ['GET', 'HEAD'].includes(request.method)
        ? undefined
        : await request.text(),

      cache: 'no-store',
    });

    const body = await response.arrayBuffer();

    return new NextResponse(body, {
      status: response.status,

      headers: {
        'Content-Type':
          response.headers.get('content-type') ||
          'application/json',
      },
    });
  } catch (error) {
    console.error('PHP API proxy error:', error);

    return NextResponse.json(
      {
        success: false,
        error: 'PHP API tidak dapat dihubungi',
      },
      { status: 502 }
    );
  }
}

type RouteContext = {
  params: {
    path: string[];
  };
};

export async function GET(
  request: NextRequest,
  { params }: RouteContext
) {
  return proxy(request, params.path);
}

export async function POST(
  request: NextRequest,
  { params }: RouteContext
) {
  return proxy(request, params.path);
}

export async function PUT(
  request: NextRequest,
  { params }: RouteContext
) {
  return proxy(request, params.path);
}

export async function DELETE(
  request: NextRequest,
  { params }: RouteContext
) {
  return proxy(request, params.path);
}
