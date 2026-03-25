import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/AuthForm";
import { Container } from "@/components/Container";
import { getCurrentUser } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  const user = await getCurrentUser();
  if (user) {
    redirect("/discover");
  }

  return (
    <Container className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-semibold text-neutral-900">
          Bon retour 👋
        </h1>
        <p className="mt-2 text-neutral-600">
          Connecte-toi pour retrouver tes adresses et ton FRG Pass.
        </p>
      </div>
      <AuthForm mode="login" />
      <p className="text-sm text-neutral-500">
        Pas de compte ?{" "}
        <Link href="/signup" className="font-medium text-neutral-900">
          Créer un compte
        </Link>
      </p>
    </Container>
  );
}
