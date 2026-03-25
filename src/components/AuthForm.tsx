"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/Button";
import { createClient } from "@/lib/supabase/browser";

type AuthFormProps = {
  mode: "login" | "signup";
};

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [status, setStatus] = useState<"idle" | "loading">("idle");
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setMessage(null);

    try {
      const supabase = createClient();

      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) {
          throw error;
        }

        router.push("/discover");
        router.refresh();
        return;
      }

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName || null,
          },
        },
      });

      if (error) {
        throw error;
      }

      if (data.session) {
        router.push("/discover");
        router.refresh();
      } else {
        setMessage("Compte créé. Vérifie ton email pour confirmer.");
      }
    } catch (err) {
      setMessage(
        err instanceof Error ? err.message : "Une erreur est survenue."
      );
    } finally {
      setStatus("idle");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full flex-col gap-4"
    >
      {mode === "signup" ? (
        <input
          type="text"
          placeholder="Prénom & nom"
          value={fullName}
          onChange={(event) => setFullName(event.target.value)}
          className="rounded-2xl border border-neutral-300 px-4 py-3 text-sm focus:border-neutral-400 focus:outline-none"
        />
      ) : null}
      <input
        type="email"
        required
        placeholder="Email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        className="rounded-2xl border border-neutral-300 px-4 py-3 text-sm focus:border-neutral-400 focus:outline-none"
      />
      <input
        type="password"
        required
        placeholder="Mot de passe"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        className="rounded-2xl border border-neutral-300 px-4 py-3 text-sm focus:border-neutral-400 focus:outline-none"
      />
      <Button type="submit" disabled={status === "loading"}>
        {status === "loading"
          ? "Chargement..."
          : mode === "login"
          ? "Se connecter"
          : "Créer mon compte"}
      </Button>
      {message ? <p className="text-sm text-neutral-500">{message}</p> : null}
    </form>
  );
}
