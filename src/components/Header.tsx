import Link from "next/link";
import { Container } from "@/components/Container";
import { getCurrentUser, getProfile } from "@/lib/data";
import { LogoutButton } from "@/components/LogoutButton";
import { SITE_NAME } from "@/lib/constants";

export async function Header() {
  const user = await getCurrentUser();
  const profile = user ? await getProfile(user.id) : null;

  return (
    <header className="sticky top-0 z-30 border-b border-neutral-200 bg-white/80 backdrop-blur">
      <Container className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-lg font-semibold tracking-tight">
            {SITE_NAME}
          </Link>
        </div>
        <nav className="flex flex-wrap items-center gap-4 text-sm font-medium text-neutral-600">
          <Link href="/discover" className="transition hover:text-neutral-900">
            Adresses
          </Link>
          <Link href="/pass" className="transition hover:text-neutral-900">
            FRG Pass
          </Link>
        </nav>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          {user ? (
            <>
              <Link
                href="/profile"
                className="font-medium text-neutral-700 transition hover:text-neutral-900"
              >
                Mon profil
              </Link>
              {profile?.is_admin ? (
                <Link
                  href="/admin"
                  className="font-medium text-neutral-700 transition hover:text-neutral-900"
                >
                  Admin
                </Link>
              ) : null}
              <LogoutButton />
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="font-medium text-neutral-600 transition hover:text-neutral-900"
              >
                Connexion
              </Link>
              <Link
                href="/signup"
                className="rounded-full border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-900 transition hover:border-neutral-400"
              >
                Créer un compte
              </Link>
            </>
          )}
        </div>
      </Container>
    </header>
  );
}
