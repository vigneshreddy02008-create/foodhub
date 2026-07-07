import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { isSupabaseConfigured } from '@/lib/supabase/client';

export interface AuthUser {
  id: string;
  email: string;
  role: string;
  full_name?: string;
  avatar_url?: string;
}

/**
 * Verify the request's authentication and return the user.
 * Checks Authorization header (Bearer token) first, then falls back to cookies.
 * Returns null if not authenticated.
 */
export async function verifyAuth(request?: NextRequest): Promise<AuthUser | null> {
  if (!isSupabaseConfigured()) {
    // In mock mode, only return a user if a mock Authorization header is present
    if (request) {
      const authHeader = request.headers.get('authorization');
      if (authHeader?.startsWith('Bearer mock_jwt_')) {
        const parts = authHeader.split('_');
        const userId = parts[2] || 'mock-user';
        return {
          id: userId,
          email: 'user@example.com',
          role: 'user',
          full_name: 'Mock User',
        };
      }
    }
    // No mock header = no auth. Don't return a default user.
    return null;
  }

  try {
    const cookieStore = await cookies();

    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          },
        },
      }
    );

    // Try Bearer token first (for API clients)
    if (request) {
      const authHeader = request.headers.get('authorization');
      if (authHeader?.startsWith('Bearer ')) {
        const token = authHeader.slice(7);
        const { data } = await supabase.auth.getUser(token);
        if (data.user) {
          return {
            id: data.user.id,
            email: data.user.email || '',
            role: data.user.user_metadata?.role || 'user',
            full_name: data.user.user_metadata?.full_name || data.user.email?.split('@')[0],
            avatar_url: data.user.user_metadata?.avatar_url,
          };
        }
      }
    }

    // Fall back to session cookie
    const { data: sessionData } = await supabase.auth.getUser();
    if (sessionData?.user) {
      return {
        id: sessionData.user.id,
        email: sessionData.user.email || '',
        role: sessionData.user.user_metadata?.role || 'user',
        full_name: sessionData.user.user_metadata?.full_name || sessionData.user.email?.split('@')[0],
        avatar_url: sessionData.user.user_metadata?.avatar_url,
      };
    }

    return null;
  } catch {
    return null;
  }
}

/**
 * Require authentication for an API route handler.
 * Returns the user if authenticated, or responds with 401/403.
 */
export async function requireAuth(
  request: NextRequest,
  options?: { role?: string }
): Promise<{ user: AuthUser } | NextResponse> {
  const user = await verifyAuth(request);

  if (!user) {
    return NextResponse.json(
      { success: false, error: 'Authentication required' },
      { status: 401 }
    );
  }

  if (options?.role && user.role !== options.role) {
    return NextResponse.json(
      { success: false, error: 'Insufficient permissions' },
      { status: 403 }
    );
  }

  return { user };
}

/**
 * Wrap an API route handler with authentication.
 * Properly forwards Next.js 15 route params.
 */
export function withAuth(
  handler: (
    request: NextRequest,
    user: AuthUser,
    params?: Record<string, string | string[]>
  ) => Promise<NextResponse>,
  options?: { role?: string }
) {
  return async (
    request: NextRequest,
    context?: { params?: Promise<Record<string, string | string[]>> }
  ) => {
    const result = await requireAuth(request, options);

    if ('status' in result) {
      return result;
    }

    // Resolve the params promise if it exists (Next.js 15 pattern)
    const resolvedParams = context?.params ? await context.params : undefined;

    return handler(request, result.user, resolvedParams);
  };
}
