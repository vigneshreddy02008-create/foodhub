'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { createClient, isSupabaseConfigured } from '@/lib/supabase/client';
import { useAuthStore } from '@/store/authStore';

interface AuthError {
  message: string;
  code?: string;
}

export function useSupabaseAuth() {
  const router = useRouter();
  const { setUser, setLoading } = useAuthStore();
  const [error, setError] = useState<AuthError | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const initializeSession = useCallback(async () => {
    // Skip if Supabase is not configured — mock data handles auth
    if (!isSupabaseConfigured()) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const supabase = createClient();
      const { data: { session } } = await supabase.auth.getSession();

      if (session?.user) {
        const { data: profile } = await supabase
          .from('users')
          .select('*')
          .eq('id', session.user.id)
          .single();

        setUser({
          id: session.user.id,
          email: session.user.email || '',
          full_name: profile?.full_name || session.user.user_metadata?.full_name || '',
          avatar_url: session.user.user_metadata?.avatar_url || profile?.avatar_url,
          phone: session.user.phone || profile?.phone,
          role: profile?.role || 'user',
          created_at: session.user.created_at,
          updated_at: session.user.updated_at || session.user.created_at,
        });
      } else {
        setUser(null);
      }
    } catch (err) {
      console.error('Failed to initialize session:', err);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, [setUser, setLoading]);

  const signIn = useCallback(async (email: string, password: string) => {
    if (!isSupabaseConfigured()) {
      // Mock sign-in — accept any credentials for demo
      setUser({
        id: 'mock-user-1',
        email,
        full_name: email.split('@')[0],
        role: 'user',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });
      router.push('/');
      router.refresh();
      return true;
    }

    try {
      setIsLoading(true);
      setError(null);
      const supabase = createClient();
      const { data, error: signInError } = await supabase.auth.signInWithPassword({ email, password });

      if (signInError) {
        setError({ message: signInError.message });
        return false;
      }

      if (data.user) {
        await initializeSession();
        router.push('/');
        router.refresh();
        return true;
      }

      return false;
    } catch (err) {
      setError({ message: 'An unexpected error occurred' });
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [initializeSession, router, setUser]);

  const signUp = useCallback(async (email: string, password: string, fullName: string) => {
    if (!isSupabaseConfigured()) {
      // Mock sign-up
      setUser({
        id: 'mock-user-' + Date.now(),
        email,
        full_name: fullName,
        role: 'user',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });
      return true;
    }

    try {
      setIsLoading(true);
      setError(null);
      const supabase = createClient();
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName } },
      });

      if (signUpError) {
        setError({ message: signUpError.message });
        return false;
      }

      // Profile creation happens via DB trigger — no client-side insert
      if (data.user) {
        setUser({
          id: data.user.id,
          email,
          full_name: fullName,
          role: 'user',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        });
      }

      return true;
    } catch (err) {
      setError({ message: 'An unexpected error occurred' });
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [setUser]);

  const signInWithGoogle = useCallback(async () => {
    if (!isSupabaseConfigured()) {
      setError({ message: 'Supabase is not configured. Set up environment variables first.' });
      return false;
    }

    try {
      setIsLoading(true);
      setError(null);
      const supabase = createClient();
      const { error: oAuthError } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: `${window.location.origin}/auth/callback` },
      });

      if (oAuthError) {
        setError({ message: oAuthError.message });
        return false;
      }

      return true;
    } catch (err) {
      setError({ message: 'Failed to start Google sign in' });
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const signInWithOTP = useCallback(async (phone: string) => {
    if (!isSupabaseConfigured()) return false;

    try {
      setIsLoading(true);
      setError(null);
      const supabase = createClient();
      const { error: otpError } = await supabase.auth.signInWithOtp({ phone });
      if (otpError) { setError({ message: otpError.message }); return false; }
      return true;
    } catch (err) {
      setError({ message: 'Failed to send OTP' });
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const verifyOTP = useCallback(async (phone: string, token: string) => {
    if (!isSupabaseConfigured()) return false;

    try {
      setIsLoading(true);
      setError(null);
      const supabase = createClient();
      const { data, error: verifyError } = await supabase.auth.verifyOtp({ phone, token, type: 'sms' });
      if (verifyError) { setError({ message: verifyError.message }); return false; }
      if (data.user) {
        await initializeSession();
        router.push('/');
        router.refresh();
        return true;
      }
      return false;
    } catch (err) {
      setError({ message: 'Failed to verify OTP' });
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [initializeSession, router]);

  const resetPassword = useCallback(async (email: string) => {
    if (!isSupabaseConfigured()) return true; // Mock success

    try {
      setIsLoading(true);
      setError(null);
      const supabase = createClient();
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
      });
      if (resetError) { setError({ message: resetError.message }); return false; }
      return true;
    } catch (err) {
      setError({ message: 'Failed to send reset email' });
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const signOut = useCallback(async () => {
    try {
      setIsLoading(true);
      if (isSupabaseConfigured()) {
        const supabase = createClient();
        await supabase.auth.signOut();
      }
      useAuthStore.getState().logout();
      router.push('/');
      router.refresh();
    } catch (err) {
      console.error('Failed to sign out:', err);
      useAuthStore.getState().logout();
    } finally {
      setIsLoading(false);
    }
  }, [router]);

  return {
    signIn, signUp, signInWithGoogle, signInWithOTP, verifyOTP, resetPassword,
    signOut, initializeSession, error, isLoading,
    clearError: () => setError(null),
  };
}
