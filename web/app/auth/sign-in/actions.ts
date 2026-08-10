'use server';

import { auth } from '@/lib/auth/server';
import { redirect } from 'next/navigation';

export async function signInWithEmail(
  _prevState: { error: string } | null,
  formData: FormData,
) {
  const email = String(formData.get('email') || '').trim();
  const password = String(formData.get('password') || '');
  const next = String(formData.get('next') || '/admin/suggestions').trim() || '/admin/suggestions';

  if (!email || !password) {
    return { error: 'Email and password are required.' };
  }

  const { error } = await auth.signIn.email({ email, password });
  if (error) {
    return { error: error.message || 'Failed to sign in. Try again.' };
  }

  // Only allow relative next paths
  const safeNext = next.startsWith('/') && !next.startsWith('//') ? next : '/admin/suggestions';
  redirect(safeNext);
}
