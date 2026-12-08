import AdminDashboard from '@/components/admin/AdminDashboard';
import AdminLogin from '@/components/admin/AdminLogin';
import { getSupabaseServerClient } from '@/lib/supabase/server';

export const metadata = {
  title: 'Admin | Asen Chirantha',
  robots: { index: false, follow: false }
};

export default async function AdminPage() {
  const supabase = await getSupabaseServerClient();
  if (!supabase) {
    return <AdminLogin configurationMissing />;
  }

  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) return <AdminLogin />;

  const { data: admin, error: adminError } = await supabase
    .from('admin_users')
    .select('user_id')
    .eq('user_id', user.id)
    .maybeSingle();

  if (adminError) {
    return (
      <section className="min-h-screen bg-[#080d18] px-6 pt-36 text-white">
        <div className="mx-auto max-w-2xl rounded-3xl border border-red-400/20 bg-red-400/5 p-8">
          <h1 className="text-2xl font-semibold">Could not verify admin access</h1>
          <p className="mt-3 text-slate-400">{adminError.message}</p>
        </div>
      </section>
    );
  }

  if (!admin) {
    return (
      <section className="min-h-screen bg-[#080d18] px-6 pt-36 text-white">
        <div className="mx-auto max-w-2xl rounded-3xl border border-amber-400/20 bg-amber-400/5 p-8">
          <h1 className="text-2xl font-semibold">Admin access is not enabled</h1>
          <p className="mt-3 text-slate-400">
            You are signed in, but this account is not listed as a site administrator. Follow the setup guide to grant admin access.
          </p>
        </div>
      </section>
    );
  }

  return <AdminDashboard email={user.email ?? ''} />;
}
