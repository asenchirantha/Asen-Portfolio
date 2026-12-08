'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState, type ChangeEvent } from 'react';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';

type FieldKind = 'text' | 'textarea' | 'json' | 'gallery' | 'list' | 'boolean' | 'number' | 'image' | 'video' | 'document';
type CMSRow = Record<string, unknown> & { id?: string | number };
type Field = { key: string; label: string; kind?: FieldKind; help?: string; accept?: string };
type Collection = { label: string; table: string; fields: Field[]; orderBy?: string; defaults: CMSRow };

const profileFields: Field[] = [
  { key: 'name', label: 'Name' },
  { key: 'title', label: 'Professional title' },
  { key: 'headline', label: 'Hero headline', kind: 'textarea' },
  { key: 'about', label: 'About you', kind: 'textarea' },
  { key: 'email', label: 'Contact email' },
  { key: 'avatar_url', label: 'Profile photo', kind: 'image' },
  { key: 'hero_image_url', label: 'Hero background image', kind: 'image' },
  { key: 'metrics', label: 'Metrics (JSON array)', kind: 'json', help: '[{"label":"Clients","value":"30","suffix":"+"}]' },
  { key: 'skills', label: 'Skills (JSON array)', kind: 'json', help: '["Product design","React","Research"]' },
  { key: 'education', label: 'Education (JSON array)', kind: 'json', help: '[{"institution":"University","qualification":"Degree","year":"2026","detail":""}]' },
  { key: 'experience', label: 'Professional experience (JSON array)', kind: 'json', help: '[{"organization":"Company","role":"Role","period":"2024–2026","detail":""}]' },
  { key: 'social_links', label: 'Social links (JSON array)', kind: 'json', help: 'Include each profile as {"label":"LinkedIn","url":"https://..."}.' }
];

const collections: Record<string, Collection> = {
  projects: {
    label: 'Projects',
    table: 'projects',
    orderBy: 'sort_order',
    defaults: { title: '', slug: '', summary: '', category: '', year: '', url: '', featured: false, is_published: false, sort_order: 0, cover_url: '', hero_url: '', gallery_urls: [], video_url: '', content: '', tools: [] },
    fields: [
      { key: 'title', label: 'Project title' }, { key: 'slug', label: 'Page URL slug', help: 'Use a short URL-friendly name, e.g. brand-redesign.' },
      { key: 'summary', label: 'Short summary', kind: 'textarea' }, { key: 'category', label: 'Category' },
      { key: 'year', label: 'Year' }, { key: 'url', label: 'Live project URL' }, { key: 'featured', label: 'Feature on landing page', kind: 'boolean' },
      { key: 'is_published', label: 'Published on website', kind: 'boolean' }, { key: 'sort_order', label: 'Display order', kind: 'number' },
      { key: 'cover_url', label: 'Card cover image', kind: 'image' }, { key: 'hero_url', label: 'Project banner image', kind: 'image' },
      { key: 'gallery_urls', label: 'Project gallery images', kind: 'gallery', help: 'Upload multiple images; uploaded URLs are added to this list.' },
      { key: 'video_url', label: 'Project video', kind: 'video' }, { key: 'tools', label: 'Tools / technologies (JSON array)', kind: 'json' },
      { key: 'content', label: 'Case study (Markdown)', kind: 'textarea', help: 'Use headings, paragraphs, lists, and Markdown links.' }
    ]
  },
  journal_posts: {
    label: 'Writing',
    table: 'journal_posts',
    orderBy: 'published_at',
    defaults: { title: '', slug: '', excerpt: '', body: '', kind: 'article', cover_url: '', external_url: '', document_url: '', is_published: false, published_at: new Date().toISOString() },
    fields: [
      { key: 'title', label: 'Title' }, { key: 'slug', label: 'Page URL slug' },
      { key: 'kind', label: 'Type (article, publication, research)' }, { key: 'excerpt', label: 'Summary', kind: 'textarea' },
      { key: 'cover_url', label: 'Cover image', kind: 'image' }, { key: 'external_url', label: 'Publication / source link' },
      { key: 'document_url', label: 'PDF document (optional)', kind: 'document' },
      { key: 'published_at', label: 'Published date (ISO format)' }, { key: 'is_published', label: 'Published on website', kind: 'boolean' },
      { key: 'body', label: 'Content (Markdown)', kind: 'textarea' }
    ]
  },
  clients: {
    label: 'Clients & logos',
    table: 'clients',
    orderBy: 'sort_order',
    defaults: { name: '', logo_url: '', website_url: '', is_published: false, sort_order: 0 },
    fields: [
      { key: 'name', label: 'Client name' }, { key: 'logo_url', label: 'Logo', kind: 'image' },
      { key: 'website_url', label: 'Website URL' }, { key: 'sort_order', label: 'Display order', kind: 'number' },
      { key: 'is_published', label: 'Show on website', kind: 'boolean' }
    ]
  },
  testimonials: {
    label: 'Testimonials',
    table: 'testimonials',
    orderBy: 'sort_order',
    defaults: { name: '', role: '', company: '', quote: '', avatar_url: '', is_published: false, sort_order: 0 },
    fields: [
      { key: 'name', label: 'Client name' }, { key: 'role', label: 'Role' }, { key: 'company', label: 'Company' },
      { key: 'quote', label: 'Testimonial', kind: 'textarea' }, { key: 'avatar_url', label: 'Portrait (optional)', kind: 'image' },
      { key: 'sort_order', label: 'Display order', kind: 'number' }, { key: 'is_published', label: 'Show on website', kind: 'boolean' }
    ]
  }
};

const tabs = [
  { id: 'profile', label: 'Profile' },
  { id: 'projects', label: 'Projects' },
  { id: 'journal_posts', label: 'Writing' },
  { id: 'clients', label: 'Clients' },
  { id: 'testimonials', label: 'Testimonials' }
];

function formatField(field: Field, value: unknown): string | boolean {
  if (field.kind === 'boolean') return Boolean(value);
  if (field.kind === 'json' || field.kind === 'gallery') return JSON.stringify(value ?? [], null, 2);
  if (field.kind === 'number') return String(value ?? 0);
  if (value === null || value === undefined) return '';
  return String(value);
}

function parseField(field: Field, value: string | boolean): unknown {
  if (field.kind === 'boolean') return value;
  if (field.kind === 'number') return Number(value) || 0;
  if (field.kind === 'json' || field.kind === 'gallery') {
    const parsed: unknown = JSON.parse(String(value));
    if (!Array.isArray(parsed)) throw new Error(`${field.label} must be a JSON array.`);
    return parsed;
  }
  return value;
}

function slugify(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export default function AdminDashboard({ email }: { email: string }) {
  const [tab, setTab] = useState('profile');
  const [rows, setRows] = useState<CMSRow[]>([]);
  const [selected, setSelected] = useState<CMSRow | null>(null);
  const [form, setForm] = useState<Record<string, string | boolean>>({});
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [collectionCounts, setCollectionCounts] = useState<Record<string, { total: number; published: number }>>({});
  const [countsLoading, setCountsLoading] = useState(true);
  const [countsError, setCountsError] = useState('');

  const isProfile = tab === 'profile';
  const collection = collections[tab];
  const fields = useMemo(() => isProfile ? profileFields : collection.fields, [collection, isProfile]);

  useEffect(() => {
    let active = true;

    async function loadCounts() {
      const supabase = getSupabaseBrowserClient();
      if (!supabase) {
        setCountsError('Supabase is not configured.');
        setCountsLoading(false);
        return;
      }

      try {
        const results = await Promise.all(Object.entries(collections).map(async ([key, item]) => {
          const [allResult, publishedResult] = await Promise.all([
            supabase.from(item.table).select('id', { count: 'exact', head: true }),
            supabase.from(item.table).select('id', { count: 'exact', head: true }).eq('is_published', true)
          ]);
          if (allResult.error) throw new Error(`Could not load ${item.label.toLowerCase()} count: ${allResult.error.message}`);
          if (publishedResult.error) throw new Error(`Could not load published ${item.label.toLowerCase()} count: ${publishedResult.error.message}`);
          return [key, { total: allResult.count ?? 0, published: publishedResult.count ?? 0 }] as const;
        }));

        if (active) setCollectionCounts(Object.fromEntries(results));
      } catch (countError) {
        if (active) setCountsError(countError instanceof Error ? countError.message : 'Could not load content overview.');
      } finally {
        if (active) setCountsLoading(false);
      }
    }

    loadCounts();
    return () => { active = false; };
  }, []);

  useEffect(() => {
    let active = true;
    setError('');
    setNotice('');

    async function load() {
      setLoading(true);
      const supabase = getSupabaseBrowserClient();
      if (!supabase) {
        setError('Supabase is not configured.');
        setLoading(false);
        return;
      }

      try {
        const query = isProfile
          ? supabase.from('site_profile').select('*').eq('id', 1).maybeSingle()
          : supabase.from(collection.table).select('*').order(collection.orderBy ?? 'created_at', { ascending: true });
        const { data, error: loadError } = await query;
        if (!active) return;
        if (loadError) {
          setError(loadError.message);
        } else if (isProfile) {
          const row = (data as CMSRow | null) ?? { id: 1 };
          setRows(row.id ? [row] : []);
          setSelected(row);
          setForm(Object.fromEntries(fields.map((field) => [field.key, formatField(field, row[field.key])])));
        } else {
          const collectionRows = (data as CMSRow[]) ?? [];
          setRows(collectionRows);
          if (collectionRows.length) {
            setSelected(collectionRows[0]);
            setForm(Object.fromEntries(fields.map((field) => [field.key, formatField(field, collectionRows[0][field.key])])));
          } else {
            setSelected(null);
            setForm({});
          }
        }
      } catch (loadError) {
        if (active) setError(loadError instanceof Error ? loadError.message : 'Could not load content.');
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => { active = false; };
  }, [collection, fields, isProfile, tab]);

  function selectRecord(row: CMSRow | null) {
    setSelected(row);
    setError('');
    setNotice('');
    const defaults = isProfile ? {} : collection.defaults;
    setForm(Object.fromEntries(fields.map((field) => [
      field.key,
      formatField(field, row ? row[field.key] : defaults[field.key])
    ])));
  }

  async function uploadMedia(field: Field, event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    setError('');
    setNotice('');
    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setError('Supabase is not configured.');
      return;
    }

    setSaving(true);
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError || !user) {
        throw new Error(userError?.message ?? 'Your session expired. Sign in again.');
      }

      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-');
      const path = `${user.id}/${tab}/${crypto.randomUUID()}-${safeName}`;
      const { error: uploadError } = await supabase.storage.from('portfolio-media').upload(path, file, { upsert: false });
      if (uploadError) throw new Error(uploadError.message);

      const { data } = supabase.storage.from('portfolio-media').getPublicUrl(path);
      if (field.kind === 'gallery') {
        const currentGallery = JSON.parse(String(form[field.key] ?? '[]')) as unknown;
        if (!Array.isArray(currentGallery)) throw new Error('Gallery must be a JSON array.');
        setForm((current) => ({ ...current, [field.key]: JSON.stringify([...currentGallery, data.publicUrl], null, 2) }));
        setNotice('Image uploaded and added to the gallery. Save the record to publish it.');
      } else {
        setForm((current) => ({ ...current, [field.key]: data.publicUrl }));
        setNotice('Media uploaded. Save the record to publish the link.');
      }
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : 'Could not upload this file.');
    } finally {
      setSaving(false);
    }
  }

  async function saveRecord() {
    setError('');
    setNotice('');
    setSaving(true);
    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setError('Supabase is not configured.');
      setSaving(false);
      return;
    }

    try {
      const payload: CMSRow = Object.fromEntries(fields.map((field) => [field.key, parseField(field, form[field.key] ?? (field.kind === 'boolean' ? false : ''))]));
      if (!isProfile && 'slug' in payload && !payload.slug && typeof payload.title === 'string') {
        payload.slug = slugify(payload.title);
      }

      const result = isProfile
        ? await supabase.from('site_profile').upsert({ id: 1, ...payload }).select().single()
        : selected?.id
          ? await supabase.from(collection.table).update(payload).eq('id', selected.id).select().single()
          : await supabase.from(collection.table).insert(payload).select().single();

      if (result.error) throw new Error(result.error.message);
      setNotice('Saved successfully.');
      const saved = result.data as CMSRow;
      if (isProfile) {
        setRows([saved]);
        selectRecord(saved);
      } else {
        setRows((current) => selected?.id
          ? current.map((row) => row.id === saved.id ? saved : row)
          : [...current, saved]);
        selectRecord(saved);
      }
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Could not save this item.');
    } finally {
      setSaving(false);
    }
  }

  async function deleteRecord() {
    if (isProfile || !selected?.id || !window.confirm('Delete this item permanently?')) return;
    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setError('Supabase is not configured.');
      return;
    }
    setSaving(true);
    try {
      const { error: deleteError } = await supabase.from(collection.table).delete().eq('id', selected.id);
      if (deleteError) throw new Error(deleteError.message);
      const remaining = rows.filter((row) => row.id !== selected.id);
      setRows(remaining);
      selectRecord(remaining[0] ?? null);
      setNotice('Item deleted.');
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : 'Could not delete this item.');
    } finally {
      setSaving(false);
    }
  }

  async function signOut() {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setError('Supabase is not configured.');
      return;
    }
    try {
      const { error: signOutError } = await supabase.auth.signOut();
      if (signOutError) throw new Error(signOutError.message);
      window.location.reload();
    } catch (signOutError) {
      setError(signOutError instanceof Error ? signOutError.message : 'Could not sign out.');
    }
  }

  function updateField(key: string, value: string | boolean) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  return (
    <section className="min-h-screen bg-[#080d18] px-4 pb-20 pt-28 text-white sm:px-6">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col gap-5 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-300">Portfolio studio</p>
            <h1 className="mt-2 text-3xl font-bold">Your dashboard</h1>
            <p className="mt-2 text-sm text-slate-400">Signed in as {email}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/" target="_blank" className="w-fit rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:border-white/25 hover:text-white">
              View website ↗
            </Link>
            <button onClick={signOut} className="w-fit rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:border-white/25 hover:text-white">
              Sign out
            </button>
          </div>
        </header>

        <section className="mb-8 rounded-3xl border border-white/10 bg-white/[0.025] p-5 sm:p-7" aria-label="Content overview">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">Workspace overview</p>
              <h2 className="mt-2 text-xl font-semibold">Your portfolio, at a glance</h2>
            </div>
            <p className="text-sm text-slate-500">Choose a section to manage its content.</p>
          </div>
          {countsError && <p role="status" className="mb-4 rounded-xl border border-amber-300/20 bg-amber-300/5 p-3 text-sm text-amber-100">{countsError}</p>}
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
            {tabs.map((item) => {
              const count = collectionCounts[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`rounded-2xl border p-4 text-left transition hover:-translate-y-0.5 ${tab === item.id ? 'border-blue-300/30 bg-blue-400/[0.08]' : 'border-white/[0.08] bg-black/10 hover:border-white/20'}`}
                  aria-current={tab === item.id ? 'page' : undefined}
                >
                  <span className="block text-sm font-medium text-slate-300">{item.label}</span>
                  {item.id === 'profile' ? (
                    <span className="mt-3 block text-sm font-semibold text-white">Site identity</span>
                  ) : (
                    <>
                      <span className="mt-2 block text-2xl font-semibold tracking-tight text-white">
                        {countsLoading ? '—' : count?.total ?? 0}
                        <span className="ml-2 text-xs font-medium text-slate-500">items</span>
                      </span>
                      <span className="mt-1 block text-xs text-slate-500">
                        {countsLoading ? 'Loading status…' : `${count?.published ?? 0} published · ${(count?.total ?? 0) - (count?.published ?? 0)} drafts`}
                      </span>
                    </>
                  )}
                  {item.id === 'profile' && <span className="mt-1 block text-xs text-slate-500">Bio, image, metrics & links</span>}
                  <span className="mt-4 block text-xs font-semibold text-blue-200">Manage {item.label.toLowerCase()} →</span>
                </button>
              );
            })}
          </div>
        </section>

        <nav className="mb-6 flex gap-2 overflow-x-auto pb-2" aria-label="Admin content sections">
          {tabs.map((item) => (
            <button key={item.id} onClick={() => setTab(item.id)} className={`shrink-0 rounded-full border px-4 py-2.5 text-sm font-medium transition ${tab === item.id ? 'border-blue-400/40 bg-blue-500/15 text-blue-200' : 'border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'}`}>
              {item.label}
            </button>
          ))}
        </nav>

        <div className={`grid gap-6 ${isProfile ? '' : 'lg:grid-cols-[300px_minmax(0,1fr)]'}`}>
          {!isProfile && (
            <aside className="rounded-3xl border border-white/10 bg-white/[0.03] p-4">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-semibold">{collection.label}</h2>
                <button onClick={() => selectRecord(null)} className="rounded-lg bg-blue-500/15 px-3 py-2 text-sm font-semibold text-blue-200 hover:bg-blue-500/25">
                  + New
                </button>
              </div>
              {loading ? <p className="p-3 text-sm text-slate-500">Loading…</p> : rows.length === 0 ? (
                <p className="p-3 text-sm leading-6 text-slate-500">Nothing here yet. Create your first item.</p>
              ) : (
                <ul className="space-y-1">
                  {rows.map((row) => {
                    const title = String(row.title ?? row.name ?? 'Untitled');
                    return (
                      <li key={String(row.id)}>
                        <button onClick={() => selectRecord(row)} className={`w-full rounded-xl px-3 py-3 text-left text-sm transition ${selected?.id === row.id ? 'bg-white/10 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}>
                          <span className="block truncate font-medium">{title}</span>
                          <span className={`mt-1 block text-xs ${row.is_published ? 'text-emerald-300' : 'text-slate-600'}`}>
                            {row.is_published ? 'Published' : 'Draft'}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </aside>
          )}

          <section className="min-w-0 rounded-3xl border border-white/10 bg-white/[0.03] p-5 sm:p-8">
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h2 className="text-xl font-semibold">{isProfile ? 'Profile & site details' : selected?.id ? 'Edit item' : `New ${collection.label.toLowerCase().replace(/s$/, '')}`}</h2>
                <p className="mt-1 text-sm text-slate-500">{isProfile ? 'Updates appear across the public portfolio.' : 'Drafts stay private until you publish them.'}</p>
              </div>
              {!isProfile && selected?.id && (
                <button onClick={deleteRecord} disabled={saving} className="w-fit rounded-xl border border-red-400/20 px-4 py-2 text-sm text-red-200 transition hover:bg-red-400/10 disabled:opacity-50">
                  Delete
                </button>
              )}
            </div>

            {loading ? <p className="text-sm text-slate-500">Loading content…</p> : (
              <div className="grid gap-5 md:grid-cols-2">
                {fields.map((field) => {
                  const value = form[field.key] ?? (field.kind === 'boolean' ? false : '');
                  const wide = field.kind === 'textarea' || field.kind === 'json' || field.kind === 'gallery' || field.kind === 'image' || field.kind === 'video';
                  return (
                    <label key={field.key} className={`block text-sm font-medium text-slate-300 ${wide ? 'md:col-span-2' : ''}`}>
                      <span className="mb-2 block">{field.label}</span>
                      {field.kind === 'boolean' ? (
                        <span className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/10 px-4 py-3">
                          <input type="checkbox" checked={Boolean(value)} onChange={(event) => updateField(field.key, event.target.checked)} className="h-4 w-4 accent-blue-500" />
                          <span className="text-slate-400">Enabled</span>
                        </span>
                      ) : field.kind === 'textarea' || field.kind === 'json' || field.kind === 'gallery' ? (
                        <textarea
                          rows={field.kind === 'json' ? 5 : 8}
                          value={String(value)}
                          onChange={(event) => updateField(field.key, event.target.value)}
                          className="w-full rounded-xl border border-white/10 bg-black/10 px-4 py-3 font-normal text-white outline-none transition focus:border-blue-400/50"
                        />
                      ) : (
                        <input
                          type={field.kind === 'number' ? 'number' : 'text'}
                          value={String(value)}
                          onChange={(event) => updateField(field.key, event.target.value)}
                          className="w-full rounded-xl border border-white/10 bg-black/10 px-4 py-3 font-normal text-white outline-none transition focus:border-blue-400/50"
                        />
                      )}
                      {field.help && <span className="mt-2 block text-xs font-normal leading-5 text-slate-500">{field.help}</span>}
                      {(field.kind === 'image' || field.kind === 'video' || field.kind === 'gallery' || field.kind === 'document') && (
                        <span className="mt-3 flex flex-wrap items-center gap-3">
                          <input type="file" accept={field.kind === 'video' ? 'video/mp4,video/webm' : field.kind === 'document' ? 'application/pdf' : 'image/*'} onChange={(event) => uploadMedia(field, event)} className="max-w-full text-xs text-slate-400 file:mr-3 file:rounded-lg file:border-0 file:bg-blue-500/15 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-blue-200 hover:file:bg-blue-500/25" />
                          {typeof value === 'string' && value && <a href={value} target="_blank" rel="noreferrer" className="text-xs text-blue-300 hover:text-blue-200">Preview ↗</a>}
                        </span>
                      )}
                    </label>
                  );
                })}
              </div>
            )}

            {error && <p role="alert" className="mt-5 rounded-xl border border-red-400/20 bg-red-400/5 p-3 text-sm text-red-200">{error}</p>}
            {notice && <p role="status" className="mt-5 rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-3 text-sm text-emerald-200">{notice}</p>}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button onClick={saveRecord} disabled={saving || loading} className="rounded-xl bg-blue-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-400 disabled:cursor-wait disabled:opacity-50">
                {saving ? 'Saving…' : 'Save changes'}
              </button>
              <span className="text-xs text-slate-500">Your changes are saved securely in Supabase.</span>
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
