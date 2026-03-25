import { Container } from "@/components/Container";

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <Container className="flex flex-col items-start justify-between gap-4 py-8 text-sm text-neutral-500 sm:flex-row sm:items-center">
        <p>© {new Date().getFullYear()} FRG Guide. Tous droits réservés.</p>
        <div className="flex items-center gap-4">
          <span>Paris • FRG Pass</span>
        </div>
      </Container>
    </footer>
  );
}
