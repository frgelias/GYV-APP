// @ts-nocheck
import type {
  Category,
  City,
  Place,
  Profile,
  Subscription,
} from "@/types/db";
import { createClient } from "@/lib/supabase/server";

export type PlaceWithRelations = Place & {
  categories: Category | null;
  cities: City | null;
};

export async function getCurrentUser() {
  const supabase = createClient();
  const { data } = await supabase.auth.getUser();
  return data.user ?? null;
}

export async function getProfile(userId: string) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("profiles")
    .select("id, full_name, email, is_admin, created_at")
    .eq("id", userId)
    .single();

  if (error) {
    return null;
  }

  return data as Profile;
}

export async function getSubscription(userId: string) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("subscriptions")
    .select("id, user_id, stripe_customer_id, stripe_subscription_id, status, current_period_end, created_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) {
    return null;
  }

  return (data ?? null) as Subscription | null;
}

export async function getCities() {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("cities")
    .select("id, name, slug")
    .order("name", { ascending: true });

  if (error) {
    return [];
  }

  return data as City[];
}

export async function getCategories() {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("categories")
    .select("id, name, slug")
    .order("name", { ascending: true });

  if (error) {
    return [];
  }

  return data as Category[];
}

export async function getPlaces(filters: {
  citySlug?: string;
  categorySlug?: string;
}) {
  const supabase = createClient();
  let query = supabase
    .from("places")
    .select(
      "id, name, slug, short_description, image_url, is_partner, discount_percent, categories!inner(name, slug), cities!inner(name, slug)"
    )
    .order("created_at", { ascending: false });

  if (filters.citySlug) {
    query = query.eq("cities.slug", filters.citySlug);
  }

  if (filters.categorySlug) {
    query = query.eq("categories.slug", filters.categorySlug);
  }

  const { data, error } = await query;

  if (error) {
    return [];
  }

  return data as PlaceWithRelations[];
}

export async function getPlaceBySlug(slug: string) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("places")
    .select(
      "id, name, slug, short_description, long_description, address, google_maps_url, image_url, is_partner, discount_percent, average_price, tags, created_at, categories(name, slug), cities(name, slug)"
    )
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    return null;
  }

  return (data ?? null) as PlaceWithRelations | null;
}
