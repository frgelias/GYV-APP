export type City = {
  id: string;
  name: string;
  slug: string;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
};

export type Place = {
  id: string;
  name: string;
  slug: string;
  city_id: string;
  category_id: string;
  short_description: string;
  long_description: string;
  address: string;
  google_maps_url: string;
  image_url: string | null;
  is_partner: boolean;
  discount_percent: number | null;
  average_price: string | null;
  tags: string[] | null;
  created_at: string;
};

export type Profile = {
  id: string;
  full_name: string | null;
  email: string;
  is_admin: boolean;
  created_at: string;
};

export type Subscription = {
  id: string;
  user_id: string;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  status: string | null;
  current_period_end: string | null;
  created_at: string;
};
