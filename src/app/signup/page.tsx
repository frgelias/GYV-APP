import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/AuthForm";
import { Container } from "@/components/Container";
import { getCurrentUser } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function SignupPage() {
  const user = await getCurrentUser();
  if (user) {
    redirect("/discover");
  }

  return (
    <Container className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-semibold text-neutral-900">
          Créer ton compte FRG
        </h1>
        <p className="mt-2 text-neutral-600">
          Rejoins la communauté pour accéder au guide et au FRG Pass.
        </p>
      </div>
      <AuthForm mode="signup" />
      <p className="text-sm text-neutral-500">
        Déjà un compte ?{" "}
        <Link href="/login" className="font-medium text-neutral-900">
          Se connecter
        </Link>
      </p>
    </Container>
  );
}
