import Link from "next/link";
import { Container } from "@/components/Container";

export default function NotFound() {
  return (
    <Container className="flex flex-col gap-4">
      <h1 className="text-3xl font-semibold text-neutral-900">
        Page introuvable
      </h1>
      <p className="text-neutral-600">
        La page demandée n&apos;existe pas ou a été déplacée.
      </p>
      <Link
        href="/"
        className="inline-flex w-fit rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-800"
      >
        Retour à l&apos;accueil
      </Link>
    </Container>
  );
}
