"use client";

import { useState } from "react";
import { Button } from "@/components/Button";

type CheckoutButtonProps = {
  label?: string;
};

export function CheckoutButton({ label = "Activer FRG Pass" }: CheckoutButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCheckout = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/stripe/checkout", { method: "POST" });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Impossible de démarrer le paiement.");
      }

      if (data.url) {
        window.location.href = data.url;
        return;
      }

      throw new Error("Lien Stripe indisponible.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur inattendue.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <Button type="button" onClick={handleCheckout} disabled={loading}>
        {loading ? "Redirection..." : label}
      </Button>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
    </div>
  );
}
