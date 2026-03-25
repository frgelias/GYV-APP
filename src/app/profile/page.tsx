import Link from "next/link";
import { redirect } from "next/navigation";
import { Badge } from "@/components/Badge";
import { Container } from "@/components/Container";
import { formatDate } from "@/lib/format";
import { getCurrentUser, getProfile, getSubscription } from "@/lib/data";
import { isSubscriptionActive } from "@/lib/subscriptions";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  const profile = await getProfile(user.id);
  const subscription = await getSubscription(user.id);
  const isActive = isSubscriptionActive(subscription);

  return (
    <Container className="flex flex-col gap-8">
      <header>
        <h1 className="text-3xl font-semibold text-neutral-900">Mon profil</h1>
        <p className="mt-2 text-neutral-600">
          Retrouve tes informations et ton statut FRG Pass.
        </p>
      </header>

      <section className="rounded-3xl border border-neutral-200 bg-white p-6">
        <div className="flex flex-col gap-2">
          <p className="text-sm text-neutral-500">Nom</p>
          <p className="text-lg font-medium text-neutral-900">
            {profile?.full_name || "—"}
          </p>
        </div>
        <div className="mt-4 flex flex-col gap-2">
          <p className="text-sm text-neutral-500">Email</p>
          <p className="text-lg font-medium text-neutral-900">{user.email}</p>
        </div>
      </section>

      <section className="rounded-3xl border border-neutral-200 bg-neutral-50/60 p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm text-neutral-500">Statut</p>
            <p className="mt-2 text-lg font-semibold text-neutral-900">
              {isActive ? "Membre FRG Pass" : "Utilisateur gratuit"}
            </p>
            {isActive && subscription?.current_period_end ? (
              <p className="mt-1 text-sm text-neutral-500">
                Prochaine échéance :{" "}
                <span className="font-medium text-neutral-700">
                  {formatDate(subscription.current_period_end)}
                </span>
              </p>
            ) : null}
          </div>
          {isActive ? (
            <Badge tone="success">FRG Pass actif</Badge>
          ) : (
            <Link
              href="/pass"
              className="rounded-full bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-neutral-800"
            >
              Rejoindre FRG Pass
            </Link>
          )}
        </div>
      </section>

      <section className="rounded-3xl border border-neutral-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-neutral-900">
          Mes villes préférées
        </h2>
        <p className="mt-2 text-neutral-600">Paris (par défaut)</p>
      </section>

      {profile?.is_admin ? (
        <section className="rounded-3xl border border-neutral-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-neutral-900">
            Accès administrateur
          </h2>
          <p className="mt-2 text-neutral-600">
            Gère les adresses et partenaires FRG.
          </p>
          <Link
            href="/admin"
            className="mt-4 inline-flex rounded-full border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-900 transition hover:border-neutral-400"
          >
            Ouvrir l&apos;admin
          </Link>
        </section>
      ) : null}
    </Container>
  );
}
