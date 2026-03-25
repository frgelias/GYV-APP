import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/Badge";
import { Container } from "@/components/Container";
import { getCurrentUser, getPlaceBySlug, getSubscription } from "@/lib/data";
import { isSubscriptionActive } from "@/lib/subscriptions";

export const dynamic = "force-dynamic";

type PlaceDetailPageProps = {
  params: { slug: string };
};

export default async function PlaceDetailPage({
  params,
}: PlaceDetailPageProps) {
  const place = await getPlaceBySlug(params.slug);

  if (!place) {
    notFound();
  }

  const user = await getCurrentUser();
  const subscription = user ? await getSubscription(user.id) : null;
  const isActive = isSubscriptionActive(subscription);

  return (
    <Container className="flex flex-col gap-8">
      <Link href="/discover" className="text-sm text-neutral-500 hover:text-neutral-700">
        ← Retour aux adresses
      </Link>

      <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-2 text-sm text-neutral-500">
            <span>{place.cities?.name ?? "Ville"}</span>
            <span>•</span>
            <span>{place.categories?.name ?? "Catégorie"}</span>
            {place.is_partner ? (
              <Badge tone="accent">Partenaire FRG</Badge>
            ) : (
              <Badge tone="neutral">Adresse recommandée</Badge>
            )}
          </div>

          <div>
            <h1 className="text-3xl font-semibold text-neutral-900">
              {place.name}
            </h1>
            <p className="mt-4 text-lg text-neutral-600">
              {place.short_description}
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-100">
            {place.image_url ? (
              <img
                src={place.image_url}
                alt={place.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-64 items-center justify-center text-sm text-neutral-400">
                Photo à venir
              </div>
            )}
          </div>

          <div className="space-y-4 text-neutral-700">
            <p>{place.long_description}</p>
            <div>
              <p className="text-sm font-medium text-neutral-500">Adresse</p>
              <p className="mt-1">{place.address}</p>
              <a
                href={place.google_maps_url}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex text-sm font-medium text-blue-600 hover:text-blue-700"
              >
                Ouvrir dans Google Maps
              </a>
            </div>
            {place.tags?.length ? (
              <div className="flex flex-wrap gap-2">
                {place.tags.map((tag) => (
                  <Badge key={tag} tone="neutral">
                    {tag}
                  </Badge>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <aside className="flex flex-col gap-4">
          {place.is_partner ? (
            <div className="rounded-3xl border border-blue-200 bg-blue-50 p-6 text-blue-900">
              <p className="text-sm font-semibold uppercase tracking-[0.2em]">
                Partenaire FRG
              </p>
              <p className="mt-3 text-lg font-semibold">
                {user && !isActive
                  ? "–20% avec FRG Pass (bientôt disponible chez ce partenaire)."
                  : "Bientôt –20% pour les membres FRG Pass."}
              </p>
              <p className="mt-2 text-sm text-blue-900/80">
                Active ton pass pour bénéficier des réductions dès l&apos;ouverture.
              </p>
              <div className="mt-4">
                {user ? (
                  isActive ? (
                    <Badge tone="success">FRG Pass actif sur ton compte</Badge>
                  ) : (
                    <Link
                      href="/pass"
                      className="inline-flex items-center justify-center rounded-full bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-neutral-800"
                    >
                      Devenir membre FRG Pass
                    </Link>
                  )
                ) : (
                  <Link
                    href="/signup"
                    className="inline-flex items-center justify-center rounded-full bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-neutral-800"
                  >
                    Créer un compte
                  </Link>
                )}
              </div>
            </div>
          ) : (
            <div className="rounded-3xl border border-neutral-200 bg-white p-6 text-sm text-neutral-600">
              Cette adresse fait partie de notre sélection. Les partenaires –20%
              arrivent bientôt dans ce quartier.
            </div>
          )}
        </aside>
      </div>
    </Container>
  );
}
