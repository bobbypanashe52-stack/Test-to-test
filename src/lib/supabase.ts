import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Product = {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  image_url: string;
  in_season: boolean;
  available: boolean;
  created_at: string;
};

export type BlogPost = {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  category: string;
  image_url: string;
  published: boolean;
  created_at: string;
};

export type ContactMessage = {
  name: string;
  email: string;
  phone?: string;
  message: string;
};

export type NewsletterSubscriber = {
  email: string;
};
