import projects from '@/data/projects';
import { getSupabaseServerClient } from '@/lib/supabase/server';

export interface Profile {
  id: number;
  name: string;
  title: string;
  headline: string;
  about: string;
  email: string;
  avatar_url: string;
  hero_image_url: string;
  metrics: { label: string; value: string; suffix?: string }[];
  skills: string[];
  education: { institution: string; qualification: string; year: string; detail?: string }[];
  experience: { organization: string; role: string; period: string; detail?: string }[];
  social_links: { label: string; url: string }[];
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  url?: string;
  slug: string;
  summary: string;
  cover_url: string;
  hero_url: string;
  gallery_urls: string[];
  video_url: string;
  content: string;
  tools: string[];
  year: string;
  featured: boolean;
}

export interface JournalPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  kind: 'article' | 'publication' | 'research';
  cover_url: string;
  external_url: string;
  document_url: string;
  published_at: string;
}

export interface Client {
  id: string;
  name: string;
  logo_url: string;
  website_url: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar_url: string;
}

export const defaultProfile: Profile = {
  id: 1,
  name: 'Asen Chirantha',
  title: 'Designer & Developer',
  headline: 'Design-led digital experiences, built with purpose.',
  about: 'I am a passionate creative developer who loves building beautiful, functional, and user-friendly digital experiences. With a strong foundation in modern web technologies and a keen eye for design, I bring ideas to life through code.\n\nMy approach combines technical expertise with creative problem-solving to deliver solutions that not only meet requirements but exceed expectations.',
  email: '',
  avatar_url: '/images/profile.jpg',
  hero_image_url: '',
  metrics: [],
  skills: [],
  education: [],
  experience: [],
  social_links: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/asen-chirantha/' },
    { label: 'GitHub', url: 'https://github.com/asenchirantha' },
    { label: 'Behance', url: 'https://www.behance.net/asenchirantha' },
    { label: 'Dribbble', url: 'https://dribbble.com/asen-chirantha' }
  ]
};

const defaultProjects: PortfolioProject[] = projects.map((project) => ({
  ...project,
  slug: project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
  summary: project.description,
  cover_url: project.image ?? '',
  hero_url: '',
  gallery_urls: [],
  video_url: '',
  content: `## ${project.title}\n\n${project.description}\n\nAdd a detailed case study, process, and results from the admin panel.`,
  tools: [],
  year: '',
  featured: true
}));

async function getClient() {
  return getSupabaseServerClient();
}

export async function getProfile(): Promise<Profile> {
  const supabase = await getClient();
  if (!supabase) return defaultProfile;

  const { data, error } = await supabase.from('site_profile').select('*').eq('id', 1).maybeSingle();
  if (error) throw new Error(`Could not load portfolio profile: ${error.message}`);

  return (data as Profile | null) ?? defaultProfile;
}

export async function getProjects(): Promise<PortfolioProject[]> {
  const supabase = await getClient();
  if (!supabase) return defaultProjects;

  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('is_published', true)
    .order('sort_order', { ascending: true });
  if (error) throw new Error(`Could not load portfolio projects: ${error.message}`);

  return (data as PortfolioProject[]) ?? [];
}

export async function getProject(slug: string): Promise<PortfolioProject | null> {
  const supabase = await getClient();
  if (!supabase) return defaultProjects.find((project) => project.slug === slug) ?? null;

  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('slug', slug)
    .eq('is_published', true)
    .maybeSingle();
  if (error) throw new Error(`Could not load portfolio project: ${error.message}`);

  return (data as PortfolioProject | null) ?? null;
}

export async function getJournalPosts(): Promise<JournalPost[]> {
  const supabase = await getClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from('journal_posts')
    .select('*')
    .eq('is_published', true)
    .order('published_at', { ascending: false });
  if (error) throw new Error(`Could not load writing: ${error.message}`);

  return (data as JournalPost[]) ?? [];
}

export async function getJournalPost(slug: string): Promise<JournalPost | null> {
  const supabase = await getClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from('journal_posts')
    .select('*')
    .eq('slug', slug)
    .eq('is_published', true)
    .maybeSingle();
  if (error) throw new Error(`Could not load writing: ${error.message}`);

  return (data as JournalPost | null) ?? null;
}

export async function getClients(): Promise<Client[]> {
  const supabase = await getClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from('clients')
    .select('*')
    .eq('is_published', true)
    .order('sort_order', { ascending: true });
  if (error) throw new Error(`Could not load clients: ${error.message}`);

  return (data as Client[]) ?? [];
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const supabase = await getClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from('testimonials')
    .select('*')
    .eq('is_published', true)
    .order('sort_order', { ascending: true });
  if (error) throw new Error(`Could not load testimonials: ${error.message}`);

  return (data as Testimonial[]) ?? [];
}
