import { useState } from "react";
import { destinations } from "@/lib/data/destinations";

export function QuickBooking() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
      className="bg-background/95 backdrop-blur-md border border-border rounded-sm shadow-lift p-6 md:p-8 max-w-5xl"
    >
      {submitted ? (
        <div className="py-6 text-center">
          <p className="eyebrow" style={{ color: "var(--gold)" }}>Demande envoyée</p>
          <h3 className="font-display text-2xl mt-3">Merci, nous revenons vers vous sous 24h.</h3>
        </div>
      ) : (
        <>
          <div className="grid md:grid-cols-[1.4fr_1fr_1fr_auto] gap-5 items-end">
            <Field label="Destination">
              <select
                required
                className="w-full bg-transparent border-b border-border py-2.5 text-base focus:outline-none focus:border-foreground"
                defaultValue=""
              >
                <option value="" disabled>Où rêvez-vous ?</option>
                {destinations.map((d) => (
                  <option key={d.slug} value={d.slug}>{d.name}</option>
                ))}
              </select>
            </Field>
            <Field label="Date de départ">
              <input
                type="date"
                required
                className="w-full bg-transparent border-b border-border py-2.5 text-base focus:outline-none focus:border-foreground"
              />
            </Field>
            <Field label="Voyageurs">
              <input
                type="number"
                min={1}
                max={12}
                defaultValue={2}
                required
                className="w-full bg-transparent border-b border-border py-2.5 text-base focus:outline-none focus:border-foreground"
              />
            </Field>
            <button
              type="submit"
              className="text-[0.78rem] tracking-[0.22em] uppercase font-medium px-7 py-3.5 bg-primary text-primary-foreground rounded-full hover:bg-foreground transition-colors whitespace-nowrap"
            >
              Composer
            </button>
          </div>
        </>
      )}
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="eyebrow block mb-2">{label}</span>
      {children}
    </label>
  );
}
