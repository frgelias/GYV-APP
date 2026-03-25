import Link from "next/link";
import { Container } from "@/components/Container";
import { PlaceCard } from "@/components/PlaceCard";
import { DEFAULT_CITY_SLUG } from "@/lib/constants";
import { getCategories, getCities, getPlaces } from "@/lib/data";
import { cn } from "@/lib/cn";

export const dynamic = "force-dynamic";

type DiscoverPageProps = {
  searchParams?: { city?: string; category?: string };
};

export default async function DiscoverPage({ searchParams }: DiscoverPageProps) {
  const citySlug =
    typeof searchParams?.city === "string"
      ? searchParams?.city
      : DEFAULT_CITY_SLUG;
  const categorySlug =
    typeof searchParams?.category === "string"
      ? searchParams?.category
      : "all";

  const [cities, categories, places] = await Promise.all([
    getCities(),
    getCategories(),
    getPlaces({
      citySlug,
      categorySlug: categorySlug === "all" ? undefined : categorySlug,
    }),
  ]);

  const buildHref = (city?: string, category?: string) => {
    const params = new URLSearchParams();
    if (city && city !== DEFAULT_CITY_SLUG) {
      params.set("city", city);
    }
    if (category && category !== "all") {
      params.set("category", category);
    }
    const query = params.toString();
    return query ? `/discover?${query}` : "/discover";
  };

  const cityOptions =
    cities.length > 0
      ? cities
      : [{ id: DEFAULT_CITY_SLUG, name: "Paris", slug: DEFAULT_CITY_SLUG }];

  return (
    <Container className="flex flex-col gap-10">
      <header className="flex flex-col gap-4">
        <h1 className="text-3xl font-semibold text-neutral-900">
          Découvrir les adresses FRG
        </h1>
        <p className="text-neutral-600">
          Une sélection locale, étudiante et toujours en mouvement.
        </p>
      </header>

      <section className="flex flex-col gap-4">
        <p className="text-sm font-medium text-neutral-500">Ville</p>
        <div className="flex flex-wrap gap-2">
          {cityOptions.map((city) => {
            const active = city.slug === citySlug;
            return (
              <Link
                key={city.id}
                href={buildHref(city.slug, categorySlug)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm transition",
                  active
                    ? "border-neutral-900 bg-neutral-900 text-white"
                    : "border-neutral-200 text-neutral-600 hover:border-neutral-300"
                )}
              >
                {city.name}
              </Link>
            );
          })}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <p className="text-sm font-medium text-neutral-500">Catégorie</p>
        <div className="flex flex-wrap gap-2">
          <Link
            href={buildHref(citySlug, "all")}
            className={cn(
              "rounded-full border px-4 py-2 text-sm transition",
              categorySlug === "all"
                ? "border-neutral-900 bg-neutral-900 text-white"
                : "border-neutral-200 text-neutral-600 hover:border-neutral-300"
            )}
          >
            Tous
          </Link>
          {categories.map((category) => {
            const active = category.slug === categorySlug;
            return (
              <Link
                key={category.id}
                href={buildHref(citySlug, category.slug)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm transition",
                  active
                    ? "border-neutral-900 bg-neutral-900 text-white"
                    : "border-neutral-200 text-neutral-600 hover:border-neutral-300"
                )}
              >
                {category.name}
              </Link>
            );
          })}
        </div>
      </section>

      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {places.length ? (
          places.map((place) => <PlaceCard key={place.id} place={place} />)
        ) : (
          <div className="rounded-3xl border border-neutral-200 bg-white p-8 text-neutral-600">
            Aucune adresse pour cette sélection.
          </div>
        )}
      </section>
    </Container>
  );
}
