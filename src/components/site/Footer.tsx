import { Link } from "@tanstack/react-router";
import { Bus, MapPin, Phone, Mail, Clock } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="bg-primary text-primary-foreground mt-24 relative overflow-hidden">
      <div className="absolute inset-0 pattern-wax text-white pointer-events-none" />
      <div className="relative mx-auto max-w-[1320px] px-6 md:px-10 py-16 grid md:grid-cols-[1.4fr_1fr_1fr_1.3fr] gap-10">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="w-10 h-10 rounded-full bg-sun-gradient flex items-center justify-center">
              <Bus size={20} className="text-white" />
            </span>
            <span className="font-display text-2xl font-semibold">
              Téranga<span style={{ color: "var(--ocre)" }}>.</span>Express
            </span>
          </div>
          <p className="mt-5 text-sm leading-relaxed opacity-80 max-w-sm">
            {t("footer.tagline")}
          </p>
          <p className="mt-3 text-sm leading-relaxed opacity-70 max-w-sm">
            Voyagez en toute sécurité à travers le Sénégal et l'Afrique de l'Ouest avec nos bus confortables et nos chauffeurs expérimentés.
          </p>
        </div>

        <div>
          <h3 className="eyebrow mb-5" style={{ color: "var(--ocre)" }}>{t("footer.explore")}</h3>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/destinations" className="opacity-85 hover:opacity-100">{t("nav.destinations")}</Link></li>
            <li><Link to="/tarifs" className="opacity-85 hover:opacity-100">{t("nav.fares")}</Link></li>
            <li><Link to="/faq" className="opacity-85 hover:opacity-100">{t("nav.faq")}</Link></li>
            <li><Link to="/about" className="opacity-85 hover:opacity-100">{t("nav.about")}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="eyebrow mb-5" style={{ color: "var(--ocre)" }}>{t("footer.company")}</h3>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/legal" className="opacity-85 hover:opacity-100">{t("footer.legal")}</Link></li>
            <li><Link to="/legal" className="opacity-85 hover:opacity-100">{t("footer.terms")}</Link></li>
            <li><Link to="/contact" className="opacity-85 hover:opacity-100">{t("nav.contact")}</Link></li>
          </ul>
          <h3 className="eyebrow mt-7 mb-3" style={{ color: "var(--ocre)" }}>{t("footer.payment")}</h3>
          <div className="flex gap-2">
            <span className="px-2.5 py-1 text-[0.7rem] font-semibold rounded bg-white/10">Wave</span>
            <span className="px-2.5 py-1 text-[0.7rem] font-semibold rounded bg-white/10">Orange Money</span>
            <span className="px-2.5 py-1 text-[0.7rem] font-semibold rounded bg-white/10">Cash</span>
          </div>
        </div>

        <div>
          <h3 className="eyebrow mb-5" style={{ color: "var(--ocre)" }}>{t("footer.contact")}</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3"><MapPin size={16} className="shrink-0 mt-0.5 opacity-70" /><span>Dakar, Scat Urbam<br />Sénégal</span></li>
            <li className="flex gap-3"><Phone size={16} className="shrink-0 mt-0.5 opacity-70" /><a href="https://wa.me/221763159797" className="hover:underline">+221 76 315 97 97</a></li>
            <li className="flex gap-3"><Mail size={16} className="shrink-0 mt-0.5 opacity-70" /><a href="mailto:contact@teranga-express.sn" className="hover:underline">contact@teranga-express.sn</a></li>
            <li className="flex gap-3"><Clock size={16} className="shrink-0 mt-0.5 opacity-70" /><span>Lun–Sam · 7h–21h<br />Dim · 8h–18h</span></li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/15">
        <div className="mx-auto max-w-[1320px] px-6 md:px-10 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs opacity-75">
          <p>© {new Date().getFullYear()} Téranga Express. {t("footer.rights")}</p>
          <p>Dakar · Sénégal 🇸🇳</p>
        </div>
      </div>
    </footer>
  );
}
