import { useMemo, useState } from "react";
import { ArrowRight, ArrowRightLeft, Search, Clock, MapPin, Users } from "lucide-react";
import { cities, findRoutes, formatXOF, formatDuration, getCity, type BusRoute } from "@/lib/data/routes";
import { useI18n } from "@/lib/i18n";
import { BookingDialog } from "@/components/site/BookingDialog";

type Trip = "oneway" | "roundtrip";

export function SearchEngine({ compact = false }: { compact?: boolean }) {
  const { t, lang } = useI18n();
  const today = new Date().toISOString().slice(0, 10);

  const [trip, setTrip] = useState<Trip>("oneway");
  const [from, setFrom] = useState("dakar");
  const [to, setTo] = useState("saint-louis");
  const [date, setDate] = useState(today);
  const [returnDate, setReturnDate] = useState("");
  const [pax, setPax] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedRoute, setSelectedRoute] = useState<BusRoute | null>(null);
  const [selectedDeparture, setSelectedDeparture] = useState<string | undefined>(undefined);

  const results = useMemo(() => (submitted ? findRoutes(from, to) : []), [submitted, from, to]);
  const fromCity = getCity(from);
  const toCity = getCity(to);

  const swap = () => { setFrom(to); setTo(from); };

  const openBooking = (rt: BusRoute, departure?: string) => {
    setSelectedRoute(rt);
    setSelectedDeparture(departure);
    setBookingOpen(true);
  };

  return (
    <div className={`w-full ${compact ? "" : "max-w-6xl"}`}>
      <form
        onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
        className="bg-background/97 backdrop-blur-md border border-border rounded-xl shadow-lift p-5 md:p-7"
      >
        {/* Trip type */}
        <div className="flex gap-2 mb-5">
          {(["oneway", "roundtrip"] as Trip[]).map((tp) => (
            <button
              key={tp}
              type="button"
              onClick={() => setTrip(tp)}
              className={`px-4 py-1.5 text-xs font-semibold tracking-wide uppercase rounded-full border transition-colors ${
                trip === tp ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {t(tp === "oneway" ? "search.oneway" : "search.roundtrip")}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-[1fr_auto_1fr_1fr_1fr_auto] gap-3 md:gap-2 items-end">
          <Field label={t("search.from")} icon={<MapPin size={14} />}>
            <CitySelect value={from} onChange={setFrom} exclude={to} />
          </Field>

          <button
            type="button"
            onClick={swap}
            className="hidden md:flex h-10 w-10 mb-1 items-center justify-center rounded-full border border-border hover:bg-secondary transition-colors"
            aria-label="Inverser"
          >
            <ArrowRightLeft size={14} />
          </button>

          <Field label={t("search.to")} icon={<MapPin size={14} />}>
            <CitySelect value={to} onChange={setTo} exclude={from} />
          </Field>

          <Field label={t("search.date")}>
            <input
              type="date"
              required
              min={today}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-transparent border-b border-border py-2 text-sm focus:outline-none focus:border-foreground"
            />
          </Field>

          {trip === "roundtrip" ? (
            <Field label={t("search.return")}>
              <input
                type="date"
                min={date}
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                className="w-full bg-transparent border-b border-border py-2 text-sm focus:outline-none focus:border-foreground"
              />
            </Field>
          ) : (
            <Field label={t("search.passengers")} icon={<Users size={14} />}>
              <input
                type="number"
                min={1}
                max={20}
                value={pax}
                onChange={(e) => setPax(Math.max(1, Number(e.target.value)))}
                className="w-full bg-transparent border-b border-border py-2 text-sm focus:outline-none focus:border-foreground"
              />
            </Field>
          )}

          <button
            type="submit"
            className="inline-flex items-center gap-2 text-[0.78rem] tracking-[0.14em] uppercase font-semibold px-6 py-3 bg-sun-gradient text-white rounded-full hover:opacity-95 transition-opacity whitespace-nowrap"
          >
            <Search size={14} /> {t("search.cta")}
          </button>
        </div>

        {trip === "roundtrip" && (
          <div className="mt-3 max-w-[180px]">
            <Field label={t("search.passengers")} icon={<Users size={14} />}>
              <input
                type="number"
                min={1}
                max={20}
                value={pax}
                onChange={(e) => setPax(Math.max(1, Number(e.target.value)))}
                className="w-full bg-transparent border-b border-border py-2 text-sm focus:outline-none focus:border-foreground"
              />
            </Field>
          </div>
        )}
      </form>

      {/* Results */}
      {submitted && (
        <div className="mt-6 animate-fade-up">
          <div className="flex items-baseline justify-between mb-4 px-1">
            <h3 className="font-display text-2xl">
              {fromCity?.name} <ArrowRight size={18} className="inline mx-1 opacity-50" /> {toCity?.name}
            </h3>
            <p className="text-sm text-muted-foreground">{results.length} {t("search.results").toLowerCase()}</p>
          </div>

          {results.length === 0 ? (
            <div className="bg-secondary border border-border rounded-xl p-8 text-center">
              <p className="text-sm text-secondary-foreground">{t("search.no_results")}</p>
              <a
                href={`https://wa.me/221763159797?text=${encodeURIComponent(`Bonjour Téranga Express, je cherche un trajet ${fromCity?.name} → ${toCity?.name} le ${date}.`)}`}
                target="_blank"
                rel="noopener"
                className="inline-flex mt-4 px-5 py-2.5 text-xs font-semibold tracking-wide uppercase rounded-full bg-sun-gradient text-white"
              >{t("search.book_whatsapp")}</a>
            </div>
          ) : (
            <ul className="space-y-3">
              {results.map((rt, i) => (
                <li key={i} className="bg-card border border-border rounded-xl p-5 md:p-6 hover-lift">
                  <div className="grid md:grid-cols-[1fr_auto_auto] gap-4 md:items-center">
                    <div>
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="font-display text-xl md:text-2xl">
                          {getCity(rt.from)?.name} → {getCity(rt.to)?.name}
                        </span>
                        {rt.stops.length === 0 ? (
                          <span className="text-[0.65rem] tracking-wider uppercase font-semibold px-2 py-0.5 rounded bg-baobab/10" style={{ background: "color-mix(in oklab, var(--baobab) 12%, transparent)", color: "var(--baobab)" }}>
                            {t("search.direct")}
                          </span>
                        ) : (
                          <span className="text-[0.7rem] text-muted-foreground">
                            {t("search.stops")}: {rt.stops.map((s) => getCity(s)?.name).join(" · ")}
                          </span>
                        )}
                      </div>
                      <div className="mt-2 flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-1.5"><Clock size={12} /> {formatDuration(rt.durationMin, lang)}</span>
                        <span>{t("search.departures")} : {rt.departures.join(" · ")}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[0.7rem] uppercase tracking-wider text-muted-foreground">{t("search.from_price")}</p>
                      <p className="font-display text-2xl" style={{ color: "var(--bougainvillier)" }}>{formatXOF(rt.priceXOF)}</p>
                      <p className="text-xs text-muted-foreground">× {pax} = {formatXOF(rt.priceXOF * pax)}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openBooking(rt, rt.departures[0])}
                      className="inline-flex justify-center items-center text-[0.78rem] tracking-[0.14em] uppercase font-semibold px-5 py-3 rounded-full bg-primary text-primary-foreground hover:opacity-90 transition-opacity whitespace-nowrap"
                    >{t("search.book_whatsapp")}</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <BookingDialog
        open={bookingOpen}
        onOpenChange={setBookingOpen}
        route={selectedRoute}
        travelDate={date}
        returnDate={trip === "roundtrip" ? returnDate : undefined}
        pax={pax}
        departure={selectedDeparture}
      />
    </div>
  );
}
    </div>
  );
}

function Field({ label, icon, children }: { label: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="eyebrow !text-[0.62rem] flex items-center gap-1.5 mb-1.5 text-muted-foreground">
        {icon} {label}
      </span>
      {children}
    </label>
  );
}

function CitySelect({ value, onChange, exclude }: { value: string; onChange: (v: string) => void; exclude?: string }) {
  const senegal = cities.filter((c) => c.type === "senegal" && c.slug !== exclude);
  const sousregion = cities.filter((c) => c.type === "sousregion" && c.slug !== exclude);
  return (
    <select
      required
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full bg-transparent border-b border-border py-2 text-sm focus:outline-none focus:border-foreground font-medium"
    >
      <optgroup label="Sénégal">
        {senegal.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
      </optgroup>
      <optgroup label="Afrique de l'Ouest">
        {sousregion.map((c) => <option key={c.slug} value={c.slug}>{c.name} ({c.countryName.fr})</option>)}
      </optgroup>
    </select>
  );
}
