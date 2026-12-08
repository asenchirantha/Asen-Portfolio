'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';

export default function AdminLogin({ configurationMissing = false }: { configurationMissing?: boolean }) {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setError('Supabase is not configured. Add the public project URL and anon key to your environment.');
      setSubmitting(false);
      return;
    }

    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
    setSubmitting(false);

    if (signInError) {
      setError(signInError.message);
      return;
    }

    router.refresh();
  }

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[#080d18] px-6 py-32 text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_15%,rgba(0,102,255,0.22),transparent_42%),radial-gradient(ellipse_at_15%_85%,rgba(139,92,246,0.12),transparent_38%)]" />
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 opacity-[0.08]" />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1fr_.85fr]">
        <div className="max-w-xl">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold tracking-[0.12em] text-white">
            ASEN<span className="text-blue-300">.</span>
            <span className="ml-2 border-l border-white/15 pl-3 font-normal tracking-normal text-slate-400">Back to portfolio</span>
          </Link>
          <p className="mt-14 text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">Portfolio studio</p>
          <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">Everything you make, in one place.</h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-slate-400">
            Sign in to shape your profile, publish project stories, share research, and keep your portfolio up to date.
          </p>
          <div className="mt-9 flex flex-wrap gap-2">
            {['Projects & media', 'Profile & metrics', 'Writing & research'].map((item) => (
              <span key={item} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-slate-300">{item}</span>
            ))}
          </div>
        </div>

        <div className="w-full rounded-3xl border border-white/10 bg-[#0d1424]/90 p-7 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-9">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">Admin access</span>
          <h2 className="mt-4 text-2xl font-bold">Sign in to your studio</h2>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            Use the administrator account configured for this portfolio.
          </p>

          {configurationMissing && (
            <div className="mt-6 rounded-xl border border-amber-300/20 bg-amber-300/5 p-4 text-sm leading-6 text-amber-100">
              Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to configure the CMS.
            </div>
          )}

          <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
            <label className="block text-sm font-medium text-slate-300">
              Email
              <input
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'admin-login-error' : undefined}
                className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition focus:border-blue-400/60"
              />
            </label>
            <label className="block text-sm font-medium text-slate-300">
              Password
              <input
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'admin-login-error' : undefined}
                className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition focus:border-blue-400/60"
              />
            </label>
            {error && <p id="admin-login-error" role="alert" className="rounded-xl border border-red-400/20 bg-red-400/5 p-3 text-sm text-red-200">{error}</p>}
            <button
              type="submit"
              disabled={submitting || configurationMissing}
              className="w-full rounded-xl bg-blue-500 px-5 py-3 font-semibold text-white transition hover:bg-blue-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting ? 'Signing in…' : 'Sign in securely'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
