import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
  console.error("Missing Supabase environment variables.");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { persistSession: false },
});

const city = { name: "Paris", slug: "paris" };

const categories = [
  { name: "Restaurant", slug: "restaurant" },
  { name: "Café", slug: "cafe" },
  { name: "Bar", slug: "bar" },
  { name: "Brunch", slug: "brunch" },
  { name: "Culture", slug: "culture" },
];

const places = [
  {
    name: "Le Brunch des Amis",
    slug: "le-brunch-des-amis",
    category: "brunch",
    short_description: "Brunch copieux, pancakes maison et option veggie.",
    long_description:
      "Un repaire chaleureux pour démarrer le week-end, avec un menu brunch généreux et une carte café très douce.",
    address: "12 rue des Petits Champs, 75002 Paris",
    google_maps_url:
      "https://maps.google.com/?q=12+rue+des+Petits+Champs+Paris",
    image_url:
      "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0",
    is_partner: true,
    discount_percent: 20,
    average_price: "€€",
    tags: ["brunch", "pancakes", "student-friendly"],
  },
  {
    name: "Café Lumière",
    slug: "cafe-lumiere",
    category: "cafe",
    short_description: "Specialty coffee et viennoiseries croustillantes.",
    long_description:
      "Une micro-torréfaction au cœur du Marais, idéale pour bosser ou chiller entre amis.",
    address: "5 rue du Temple, 75004 Paris",
    google_maps_url: "https://maps.google.com/?q=5+rue+du+Temple+Paris",
    image_url:
      "https://images.unsplash.com/photo-1481833761820-0509d3217039",
    is_partner: false,
    discount_percent: null,
    average_price: "€€",
    tags: ["coffee", "calme", "wifi"],
  },
  {
    name: "Le Bar Étudiant",
    slug: "le-bar-etudiant",
    category: "bar",
    short_description: "Happy hour longue et ambiance étudiante.",
    long_description:
      "Un bar simple, efficace, avec des playlists chill et des prix doux pour les petites bourses.",
    address: "41 boulevard de Sébastopol, 75001 Paris",
    google_maps_url:
      "https://maps.google.com/?q=41+boulevard+de+S%C3%A9bastopol+Paris",
    image_url:
      "https://images.unsplash.com/photo-1481833761820-0509d3217039",
    is_partner: true,
    discount_percent: 20,
    average_price: "€",
    tags: ["happy-hour", "ambiance", "étudiant"],
  },
  {
    name: "Ramen Ichi",
    slug: "ramen-ichi",
    category: "restaurant",
    short_description: "Ramen maison, bouillons riches et toppings généreux.",
    long_description:
      "Une cantine japonaise conviviale avec des ramens fumants et un service rapide.",
    address: "18 rue Sainte-Anne, 75001 Paris",
    google_maps_url:
      "https://maps.google.com/?q=18+rue+Sainte-Anne+Paris",
    image_url:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
    is_partner: false,
    discount_percent: null,
    average_price: "€€",
    tags: ["ramen", "japon", "quick"],
  },
  {
    name: "La Pinsa Paris",
    slug: "la-pinsa-paris",
    category: "restaurant",
    short_description: "Pinsa romaine croustillante, options veggie.",
    long_description:
      "Pâte légère et garnitures fraîches pour un dîner rapide entre potes.",
    address: "3 rue Oberkampf, 75011 Paris",
    google_maps_url: "https://maps.google.com/?q=3+rue+Oberkampf+Paris",
    image_url:
      "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe",
    is_partner: true,
    discount_percent: 20,
    average_price: "€€",
    tags: ["italien", "pinsa", "veggie"],
  },
  {
    name: "Studio 12",
    slug: "studio-12",
    category: "culture",
    short_description: "Cinéma indépendant, programmation pointue.",
    long_description:
      "Une salle cosy pour découvrir des films d’auteur, à deux pas de République.",
    address: "24 avenue de la République, 75011 Paris",
    google_maps_url:
      "https://maps.google.com/?q=24+avenue+de+la+R%C3%A9publique+Paris",
    image_url:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728",
    is_partner: false,
    discount_percent: null,
    average_price: "€",
    tags: ["cinema", "culture"],
  },
  {
    name: "Patchwork Coffee",
    slug: "patchwork-coffee",
    category: "cafe",
    short_description: "Flat white crémeux et cookies maison.",
    long_description:
      "Un spot lumineux avec une grande table commune pour réviser ou brainstormer.",
    address: "10 rue de Charonne, 75011 Paris",
    google_maps_url: "https://maps.google.com/?q=10+rue+de+Charonne+Paris",
    image_url:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",
    is_partner: true,
    discount_percent: 20,
    average_price: "€€",
    tags: ["coffee", "cookies", "cowork"],
  },
  {
    name: "Canal Social Club",
    slug: "canal-social-club",
    category: "bar",
    short_description: "Bar animé avec vue sur le canal.",
    long_description:
      "Terrasse agréable, cocktails signature et DJ sets le week-end.",
    address: "7 quai de Jemmapes, 75010 Paris",
    google_maps_url: "https://maps.google.com/?q=7+quai+de+Jemmapes+Paris",
    image_url:
      "https://images.unsplash.com/photo-1514933651103-005eec06c04b",
    is_partner: false,
    discount_percent: null,
    average_price: "€€",
    tags: ["cocktail", "canal", "dj"],
  },
  {
    name: "Banh Mi Republic",
    slug: "banh-mi-republic",
    category: "restaurant",
    short_description: "Banh mi généreux et options veggie.",
    long_description:
      "Des sandwiches vietnamiens frais et rapides, parfaits pour la pause dej.",
    address: "22 rue du Faubourg Saint-Denis, 75010 Paris",
    google_maps_url:
      "https://maps.google.com/?q=22+rue+du+Faubourg+Saint-Denis+Paris",
    image_url:
      "https://images.unsplash.com/photo-1482049016688-2d3e1b311543",
    is_partner: false,
    discount_percent: null,
    average_price: "€",
    tags: ["banh-mi", "fast", "viet"],
  },
  {
    name: "Le Spot Culturel",
    slug: "le-spot-culturel",
    category: "culture",
    short_description: "Lieu hybride : expos, talks, DJ sets.",
    long_description:
      "Un espace créatif qui mixe art, musique et conférences. Toujours une bonne surprise.",
    address: "1 rue des Rosiers, 75004 Paris",
    google_maps_url: "https://maps.google.com/?q=1+rue+des+Rosiers+Paris",
    image_url:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
    is_partner: true,
    discount_percent: 20,
    average_price: "€€",
    tags: ["exposition", "musique", "community"],
  },
];

async function run() {
  await supabase.from("cities").upsert(city, { onConflict: "slug" });
  const { data: cityRow } = await supabase
    .from("cities")
    .select("id")
    .eq("slug", city.slug)
    .single();

  if (!cityRow) {
    throw new Error("City not found after upsert.");
  }

  await supabase.from("categories").upsert(categories, { onConflict: "slug" });
  const { data: categoryRows } = await supabase
    .from("categories")
    .select("id, slug");

  const categoryMap = new Map(
    (categoryRows || []).map((item) => [item.slug, item.id])
  );

  const placePayloads = places.map((place) => ({
    name: place.name,
    slug: place.slug,
    city_id: cityRow.id,
    category_id: categoryMap.get(place.category),
    short_description: place.short_description,
    long_description: place.long_description,
    address: place.address,
    google_maps_url: place.google_maps_url,
    image_url: place.image_url,
    is_partner: place.is_partner,
    discount_percent: place.discount_percent,
    average_price: place.average_price,
    tags: place.tags,
  }));

  const { error } = await supabase
    .from("places")
    .upsert(placePayloads, { onConflict: "slug" });

  if (error) {
    throw error;
  }

  console.log("Seed completed.");
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
