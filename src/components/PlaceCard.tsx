import Link from "next/link";
import { Badge } from "@/components/Badge";
import type { PlaceWithRelations } from "@/lib/data";

type PlaceCardProps = {
  place: PlaceWithRelations;
};

export function PlaceCard({ place }: PlaceCardProps) {
  return (
    <Link
      href={`/places/${place.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100">
        {place.image_url ? (
          <img
            src={place.image_url}
            alt={place.name}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-neutral-400">
            Photo à venir
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center gap-2 text-xs text-neutral-500">
          <span>{place.categories?.name ?? "Adresse"}</span>
          <span>•</span>
          <span>{place.cities?.name ?? "Ville"}</span>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-neutral-900">
            {place.name}
          </h3>
          <p className="mt-2 text-sm text-neutral-600">
            {place.short_description}
          </p>
        </div>
        <div>
          {place.is_partner ? (
            <Badge tone="accent">Partenaire FRG — –20% avec FRG Pass</Badge>
          ) : (
            <Badge tone="neutral">Adresse recommandée</Badge>
          )}
        </div>
      </div>
    </Link>
  );
}
