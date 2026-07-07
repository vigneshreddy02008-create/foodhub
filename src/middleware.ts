import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

// ============ CONFIGURATION ============

const PROTECTED_PAGE_ROUTES = [
  '/dashboard/user', '/dashboard/restaurant', '/dashboard/admin',
  '/dashboard/delivery', '/checkout', '/order-tracking',
];

const AUTH_PAGE_ROUTES = ['/login', '/register', '/forgot-password', '/otp-verification'];

// API route access rules — matched by path prefix
const API_ROUTE_RULES: Record<string, { methods: string[]; access: string }> = {
  '/api/auth/login': { methods: ['POST'], access: 'public' },
  '/api/auth/register': { methods: ['POST'], access: 'public' },
  '/api/restaurants': { methods: ['GET'], access: 'public' },
  '/api/coupons/validate': { methods: ['POST'], access: 'public' },
  '/api/orders': { methods: ['GET', 'POST'], access: 'auth' },
};

// Rate limiting
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 60;
const API_RATE_LIMIT_MAX = 30;

// ============ RATE LIMITER ============

interface RateLimitEntry { count: number; resetAt: number; }
const rateLimitMap = new Map<string, RateLimitEntry>();

setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of rateLimitMap.entries()) {
    if (entry.resetAt < now) rateLimitMap.delete(key);
  }
}, 60_000);

function checkRateLimit(ip: string, maxRequests: number) {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || entry.resetAt < now) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true, remaining: maxRequests - 1, resetAt: now + RATE_LIMIT_WINDOW_MS };
  }

  entry.count++;
  if (entry.count > maxRequests) {
    return { allowed: false, remaining: 0, resetAt: entry.resetAt };
  }
  return { allowed: true, remaining: maxRequests - entry.count, resetAt: entry.resetAt };
}

// ============ HELPERS ============

function addSecurityHeaders(response: NextResponse): NextResponse {
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set('X-DNS-Prefetch-Control', 'on');
  response.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(self)');
  response.headers.set(
    'Content-Security-Policy',
    "default-src 'self'; " +
      "script-src 'self' 'unsafe-inline' 'unsafe-eval'; " +
      "style-src 'self' 'unsafe-inline'; " +
      "img-src 'self' data: blob: https:; " +
      "font-src 'self' data:; " +
      "connect-src 'self' https: https://nominatim.openstreetmap.org; " +
      "frame-src 'none'; " +
      "object-src 'none'"
  );
  return response;
}

function getMatchingApiRule(pathname: string) {
  return Object.entries(API_ROUTE_RULES).find(([route]) =>
    pathname.startsWith(route)
  );
}

function isMutatingMethod(method: string): boolean {
  return ['POST', 'PUT', 'DELETE', 'PATCH'].includes(method);
}

// ============ MIDDLEWARE ============

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const isApiRoute = pathname.startsWith('/api/');
  const clientIp = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'anonymous';
  const method = request.method;

  // ============ RATE LIMITING ============
  const maxReqs = isApiRoute ? API_RATE_LIMIT_MAX : RATE_LIMIT_MAX_REQUESTS;
  const { allowed, resetAt } = checkRateLimit(clientIp, maxReqs);

  if (!allowed) {
    const retryAfter = Math.ceil((resetAt - Date.now()) / 1000);
    if (isApiRoute) {
      return NextResponse.json(
        { success: false, error: 'Too many requests', retryAfter },
        { status: 429, headers: { 'Retry-After': String(retryAfter), 'X-RateLimit-Remaining': '0' } }
      );
    }
    return new NextResponse('Too many requests', { status: 429 });
  }

  // ============ CORS PREFLIGHT ============
  if (isApiRoute && method === 'OPTIONS') {
    return new NextResponse(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        'Access-Control-Max-Age': '86400',
      },
    });
  }

  // ============ API ROUTE HANDLING ============
  if (isApiRoute) {
    // Check method + access rules
    const rule = getMatchingApiRule(pathname);

    // For public routes, skip auth check entirely and return early
    if (rule && rule[1].access === 'public') {
      if (!rule[1].methods.includes(method)) {
        return addSecurityHeaders(
          NextResponse.json({ success: false, error: 'Method not allowed' }, { status: 405 })
        );
      }
      return addSecurityHeaders(
        NextResponse.next({ headers: { 'Access-Control-Allow-Origin': '*' } })
      );
    }

    // For unmatched mutating routes, require auth by default
    if (!rule && isMutatingMethod(method)) {
      return addSecurityHeaders(
        NextResponse.json({ success: false, error: 'Authentication required' }, { status: 401 })
      );
    }

    // === AUTH CHECK (only for non-public API routes) ===
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const isConfigured = supabaseUrl && supabaseUrl !== 'your_supabase_project_url';

    let user: { id: string; role?: string } | null = null;

    if (isConfigured) {
      const supabase = createServerClient(
        supabaseUrl,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
          cookies: {
            getAll: () => request.cookies.getAll(),
            setAll: (cookiesToSet) => {
              cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
            },
          },
        }
      );

      // Check Authorization header first
      const authHeader = request.headers.get('authorization');
      if (authHeader?.startsWith('Bearer ')) {
        const { data } = await supabase.auth.getUser(authHeader.slice(7));
        if (data.user) user = { id: data.user.id, role: data.user.user_metadata?.role };
      } else {
        const { data } = await supabase.auth.getUser();
        if (data.user) user = { id: data.user.id, role: data.user.user_metadata?.role };
      }
    } else {
      // Mock mode: check for mock Bearer token
      const authHeader = request.headers.get('authorization');
      if (authHeader?.startsWith('Bearer mock_jwt_')) {
        user = { id: authHeader.split('_')[2] || 'mock', role: 'user' };
      }
    }

    // Enforce auth for non-public routes
    if (!user) {
      return addSecurityHeaders(
        NextResponse.json({ success: false, error: 'Authentication required' }, { status: 401 })
      );
    }

    // Role-based access
    if (rule && rule[1].access?.startsWith('role:') && user) {
      const requiredRole = rule[1].access.replace('role:', '');
      if (user.role !== requiredRole) {
        return addSecurityHeaders(
          NextResponse.json({ success: false, error: 'Insufficient permissions' }, { status: 403 })
        );
      }
    }

    const response = NextResponse.next();
    response.headers.set('X-User-Id', user.id);
    response.headers.set('X-User-Role', user.role || 'user');
    response.headers.set('Access-Control-Allow-Origin', '*');
    return addSecurityHeaders(response);
  }

  // ============ PAGE ROUTE HANDLING ============
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const isConfigured = supabaseUrl && supabaseUrl !== 'your_supabase_project_url';
  let user: { id: string } | null = null;

  if (isConfigured) {
    const supabase = createServerClient(
      supabaseUrl,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll: () => request.cookies.getAll(),
          setAll: (cookiesToSet) => {
            cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          },
        },
      }
    );

    const { data } = await supabase.auth.getUser();
    if (data.user) user = { id: data.user.id };
  }

  const isProtectedPage = PROTECTED_PAGE_ROUTES.some((r) => pathname.startsWith(r));
  const isAuthPage = AUTH_PAGE_ROUTES.some((r) => pathname === r);

  if (isProtectedPage && !user) {
    const url = new URL('/login', request.url);
    url.searchParams.set('redirect', pathname);
    return NextResponse.redirect(url);
  }

  if (isAuthPage && user) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return addSecurityHeaders(NextResponse.next());
}

// ============ CONFIG ============

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|manifest.json|sw.js|icons/).*)'],
};
