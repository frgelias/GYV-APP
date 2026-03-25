"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/Button";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setMessage(null);

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Une erreur est survenue.");
      }

      setStatus("success");
      setMessage("Merci ! On te tient au courant.");
      setEmail("");
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error ? error.message : "Une erreur est survenue."
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full flex-col gap-3 sm:flex-row"
    >
      <input
        type="email"
        required
        placeholder="Ton email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        className="flex-1 rounded-full border border-neutral-300 px-4 py-3 text-sm text-neutral-900 focus:border-neutral-400 focus:outline-none"
      />
      <Button type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Envoi..." : "Rejoindre la liste"}
      </Button>
      {message ? (
        <p className="text-sm text-neutral-500 sm:ml-4">{message}</p>
      ) : null}
    </form>
  );
}
