import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useI18n } from "@/lib/i18n";
import { formatXOF, formatDuration, getCity, type BusRoute } from "@/lib/data/routes";

type Props = {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  route: BusRoute | null;
  travelDate: string;
  returnDate?: string;
  pax: number;
  departure?: string;
};

export function BookingDialog({ open, onOpenChange, route, travelDate, returnDate, pax, departure }: Props) {
  const { lang } = useI18n();
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!route) return null;
  const from = getCity(route.from);
  const to = getCity(route.to);
  const tripType: "one_way" | "round_trip" = returnDate ? "round_trip" : "one_way";
  const total = route.priceXOF * pax * (tripType === "round_trip" ? 2 : 1);
  const dep = departure || route.departures[0];

  // Resolve route_id by from/to slug via cities lookup on server
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Find the actual route_id in DB
    const { data: rows, error: lookupErr } = await supabase
      .from("routes")
      .select("id, from_city:from_city_id(slug), to_city:to_city_id(slug)")
      .eq("is_active", true);

    if (lookupErr || !rows) {
      setLoading(false);
      setError(lang === "fr" ? "Erreur réseau. Réessayez." : "Network error. Try again.");
      return;
    }
    const match = rows.find(
      (r: any) => r.from_city?.slug === route.from && r.to_city?.slug === route.to,
    );
    if (!match) {
      setLoading(false);
      setError(lang === "fr" ? "Trajet introuvable." : "Route not found.");
      return;
    }

    const { data: booking, error: insErr } = await supabase
      .from("bookings")
      .insert({
        route_id: (match as any).id,
        full_name: fullName.trim(),
        phone: phone.trim(),
        email: email.trim() || null,
        passengers: pax,
        travel_date: travelDate,
        return_date: returnDate || null,
        departure_time: dep,
        trip_type: tripType,
        total_xof: total,
        notes: notes.trim() || null,
        status: "pending",
      })
      .select("reference")
      .single();

    setLoading(false);
    if (insErr || !booking) {
      setError(lang === "fr" ? "Réservation impossible. Vérifiez vos informations." : "Booking failed. Check your details.");
      return;
    }

    const details = [
      `${lang === "fr" ? "Réf" : "Ref"}: ${booking.reference}`,
      `${from?.name} → ${to?.name}`,
      `${lang === "fr" ? "Date" : "Date"}: ${travelDate}${returnDate ? ` / ${lang === "fr" ? "retour" : "return"} ${returnDate}` : ""}`,
      `${lang === "fr" ? "Départ" : "Departure"}: ${dep}`,
      `${lang === "fr" ? "Passagers" : "Passengers"}: ${pax}`,
      `${lang === "fr" ? "Durée" : "Duration"}: ${formatDuration(route.durationMin, lang)}`,
      `${lang === "fr" ? "Total" : "Total"}: ${formatXOF(total)}`,
      `${lang === "fr" ? "Nom" : "Name"}: ${fullName}`,
      `${lang === "fr" ? "Tél" : "Phone"}: ${phone}`,
    ].join("\n");
    const txt = lang === "fr"
      ? `Bonjour Téranga Express,\n\nNouvelle réservation enregistrée :\n\n${details}\n\nMerci de confirmer.`
      : `Hello Téranga Express,\n\nNew booking saved:\n\n${details}\n\nPlease confirm.`;
    window.open(`https://wa.me/221763159797?text=${encodeURIComponent(txt)}`, "_blank");
    onOpenChange(false);
    setFullName(""); setPhone(""); setEmail(""); setNotes("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">
            {from?.name} → {to?.name}
          </DialogTitle>
          <DialogDescription>
            {travelDate} · {dep} · {pax} {lang === "fr" ? "passager(s)" : "passenger(s)"} ·{" "}
            <span className="font-semibold" style={{ color: "var(--bougainvillier)" }}>{formatXOF(total)}</span>
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-3">
          <input required minLength={2} maxLength={120} value={fullName} onChange={(e) => setFullName(e.target.value)}
            placeholder={lang === "fr" ? "Nom complet" : "Full name"}
            className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-foreground" />
          <input required type="tel" minLength={6} maxLength={30} value={phone} onChange={(e) => setPhone(e.target.value)}
            placeholder={lang === "fr" ? "Téléphone (WhatsApp)" : "Phone (WhatsApp)"}
            className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-foreground" />
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
            placeholder={lang === "fr" ? "Email (optionnel)" : "Email (optional)"}
            className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-foreground" />
          <textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)}
            placeholder={lang === "fr" ? "Notes (optionnel)" : "Notes (optional)"}
            className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-foreground resize-none" />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button type="submit" disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 text-[0.78rem] tracking-[0.14em] uppercase font-semibold px-6 py-3 bg-sun-gradient text-white rounded-full disabled:opacity-60">
            {loading ? <Loader2 size={16} className="animate-spin" /> : null}
            {loading ? (lang === "fr" ? "Enregistrement…" : "Saving…") : (lang === "fr" ? "Confirmer & WhatsApp" : "Confirm & WhatsApp")}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
