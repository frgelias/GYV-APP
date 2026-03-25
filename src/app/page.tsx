import Link from "next/link";
import { Container } from "@/components/Container";
import { WaitlistForm } from "@/components/WaitlistForm";
import { FRG_PASS_PRICE_LABEL } from "@/lib/constants";

export default function Home() {
  return (
    <Container className="flex flex-col gap-16">
      <section className="flex flex-col gap-8 rounded-3xl border border-neutral-200 bg-neutral-50/60 px-6 py-12 sm:px-10">
        <div className="flex flex-col gap-4">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
            FRG Guide • Paris
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
            Le guide urbain des étudiants et jeunes actifs à Paris.
          </h1>
          <p className="text-lg text-neutral-600">
            Découvre les meilleures adresses triées à la main. Et bientôt, –20%
            chez tous nos partenaires avec FRG Pass.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/discover"
            className="inline-flex w-full items-center justify-center rounded-full bg-neutral-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-neutral-800"
          >
            Découvrir les adresses
          </Link>
          <Link
            href="/pass"
            className="inline-flex w-full items-center justify-center rounded-full border border-neutral-300 px-5 py-3 text-sm font-medium text-neutral-900 transition hover:border-neutral-400"
          >
            Rejoindre FRG Pass
          </Link>
        </div>
      </section>

      <section className="grid gap-6 sm:grid-cols-3">
        {[
          "Parcourir les meilleures adresses",
          "Devenir membre FRG Pass",
          "Profiter de –20% chez nos partenaires (bientôt)",
        ].map((step, index) => (
          <div
            key={step}
            className="rounded-3xl border border-neutral-200 bg-white p-6"
          >
            <p className="text-sm font-semibold text-neutral-400">
              0{index + 1}
            </p>
            <p className="mt-3 text-lg font-medium text-neutral-900">{step}</p>
          </div>
        ))}
      </section>

      <section className="rounded-3xl border border-neutral-200 bg-white p-8">
        <div className="flex flex-col gap-4">
          <h2 className="text-2xl font-semibold text-neutral-900">
            FRG Pass, l&apos;abonnement qui ouvre les meilleures adresses.
          </h2>
          <p className="text-neutral-600">
            Rejoins la communauté FRG Pass et débloque les avantages exclusifs
            chez nos partenaires à Paris, puis dans toutes les villes FRG.
          </p>
          <p className="text-lg font-semibold text-neutral-900">
            Prix de lancement à partir de {FRG_PASS_PRICE_LABEL}.
          </p>
        </div>
      </section>

      <section className="rounded-3xl border border-neutral-200 bg-neutral-50/60 p-8">
        <div className="flex flex-col gap-4">
          <h3 className="text-xl font-semibold text-neutral-900">
            Rejoins la liste d&apos;attente FRG Pass
          </h3>
          <p className="text-neutral-600">
            Laisse ton email pour recevoir les prochains accès et offres
            partenaires.
          </p>
          <WaitlistForm />
        </div>
      </section>
    </Container>
  );
}
