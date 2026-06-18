import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";

const KEY = "chikory.cookies.v1";

export function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!localStorage.getItem(KEY)) setShow(true);
  }, []);

  if (!show) return null;

  const set = (value: "all" | "essential") => {
    localStorage.setItem(KEY, value);
    setShow(false);
  };

  return (
    <div className="fixed bottom-4 inset-x-4 md:bottom-6 md:left-6 md:right-auto md:max-w-md z-[60] bg-background border border-border rounded-md shadow-lift p-5 animate-fade-up">
      <h4 className="font-display text-xl">Cookies & confidentialité</h4>
      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
        Nous utilisons des cookies pour mesurer l'audience et améliorer votre expérience. Vous pouvez consulter notre{" "}
        <Link to="/legal" className="underline underline-offset-4">politique de confidentialité</Link>.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          onClick={() => set("all")}
          className="text-[0.75rem] tracking-[0.2em] uppercase font-medium px-4 py-2.5 bg-primary text-primary-foreground rounded-full"
        >
          Tout accepter
        </button>
        <button
          onClick={() => set("essential")}
          className="text-[0.75rem] tracking-[0.2em] uppercase font-medium px-4 py-2.5 border border-border rounded-full"
        >
          Essentiels uniquement
        </button>
      </div>
    </div>
  );
}
