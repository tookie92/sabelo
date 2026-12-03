"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    await new Promise((r) => setTimeout(r, 1000));
    setStatus("success");
    setEmail("");
  };

  return (
    <section className="py-24 bg-gray-950 border-y border-gray-800">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-white mb-4">
          Rejoignez le cercle
        </h2>
        <p className="text-gray-400 font-light mb-8 max-w-lg mx-auto">
          Accédez aux précommandes, aux éditions limitées et aux coulisses de la maison.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <Input
            type="email"
            placeholder="Votre email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 bg-gray-900 border-gray-700 text-white placeholder-gray-500 focus:border-white"
            disabled={status !== "idle"}
            required
            aria-label="Email"
          />
          <Button type="submit" className="whitespace-nowrap" disabled={status !== "idle"}>
            {status === "loading" ? "Inscription..." : status === "success" ? "Inscrit ✓" : "S'inscrire"}
          </Button>
        </form>

        <p className="mt-4 text-sm text-gray-500 font-light">
          Pas de spam, uniquement l'essentiel. Désinscription en un clic.
        </p>
      </div>
    </section>
  );
}