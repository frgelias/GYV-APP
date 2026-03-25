import Link from "next/link";
import { Container } from "@/components/Container";
import { CheckoutButton } from "@/components/CheckoutButton";
import { FRG_PASS_PRICE_LABEL } from "@/lib/constants";
import { getCurrentUser, getSubscription } from "@/lib/data";
import { isSubscriptionActive } from "@/lib/subscriptions";

export const dynamic = "force-dynamic";

export default async function PassPage() {
  const user = await getCurrentUser();
  const subscription = user ? await getSubscription(user.id) : null;
  const isActive = isSubscriptionActive(subscription);

  return (
    <Container className="flex flex-col gap-12">
      <header className="flex flex-col gap-4">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
          FRG Pass
        </p>
        <h1 className="text-3xl font-semibold text-neutral-900">
          Un abonnement étudiant qui te donne –20% chez tous nos partenaires.
        </h1>
        <p className="text-neutral-600">
          Paris d&apos;abord, puis toutes les villes FRG à venir. Le pass est
          conçu pour grandir avec toi.
        </p>
      </header>

      <section className="grid gap-6 sm:grid-cols-2">
        <div className="rounded-3xl border border-neutral-200 bg-white p-6">
          <h2 className="text-xl font-semibold text-neutral-900">
            Ce que tu débloques
          </h2>
          <ul className="mt-4 space-y-3 text-neutral-600">
            <li>Accès à tous les lieux partenaires –20%</li>
            <li>Accès prioritaire aux events FRG.Events</li>
            <li>Support communauté & recommandations exclusives</li>
          </ul>
        </div>
        <div className="rounded-3xl border border-neutral-200 bg-neutral-50/60 p-6">
          <p className="text-sm font-medium text-neutral-500">Prix</p>
          <p className="mt-2 text-3xl font-semibold text-neutral-900">
            {FRG_PASS_PRICE_LABEL}
          </p>
          <p className="mt-2 text-sm text-neutral-500">
            Sans engagement, annulation à tout moment.
          </p>
          <div className="mt-6">
            {!user ? (
              <Link
                href="/signup"
                className="inline-flex w-full items-center justify-center rounded-full bg-neutral-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-neutral-800"
              >
                Créer un compte pour rejoindre FRG Pass
              </Link>
            ) : isActive ? (
              <p className="text-sm font-medium text-emerald-700">
                Tu es déjà membre FRG Pass 🔓
              </p>
            ) : (
              <CheckoutButton />
            )}
          </div>
        </div>
      </section>
    </Container>
  );
}
