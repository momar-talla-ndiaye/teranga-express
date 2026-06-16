import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground mt-32">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10 py-20 grid md:grid-cols-[1.4fr_1fr_1fr_1.2fr] gap-12">
        <div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-3xl">Chikory</span>
            <span className="eyebrow !text-[0.6rem] opacity-70" style={{ color: "inherit" }}>Voyage</span>
          </div>
          <p className="mt-6 text-sm leading-relaxed opacity-75 max-w-sm">
            Maison de voyage sur mesure. Nous composons des itinéraires confidentiels depuis plus de vingt ans, à travers cinq continents.
          </p>
        </div>

        <div>
          <h3 className="eyebrow mb-5" style={{ color: "var(--gold)" }}>Explorer</h3>
          <ul className="space-y-3 text-sm">
            <li><Link to="/destinations" className="opacity-80 hover:opacity-100">Destinations</Link></li>
            <li><Link to="/about" className="opacity-80 hover:opacity-100">L'agence</Link></li>
            <li><Link to="/blog" className="opacity-80 hover:opacity-100">Carnets de voyage</Link></li>
            <li><Link to="/contact" className="opacity-80 hover:opacity-100">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="eyebrow mb-5" style={{ color: "var(--gold)" }}>Maison</h3>
          <ul className="space-y-3 text-sm">
            <li><Link to="/legal" className="opacity-80 hover:opacity-100">Mentions légales</Link></li>
            <li><Link to="/legal" className="opacity-80 hover:opacity-100">Confidentialité</Link></li>
            <li><a href="#" className="opacity-80 hover:opacity-100">Conditions de vente</a></li>
          </ul>
        </div>

        <div>
          <h3 className="eyebrow mb-5" style={{ color: "var(--gold)" }}>Atelier</h3>
          <address className="not-italic text-sm leading-relaxed opacity-80">
            14 rue de Castiglione<br />
            75001 Paris, France<br />
            <a href="tel:+33142608800" className="hover:opacity-100">+33 (0)1 42 60 88 00</a><br />
            <a href="mailto:bonjour@chikory.com" className="hover:opacity-100">bonjour@chikory.com</a>
          </address>
          <p className="mt-4 text-xs opacity-60">Lun-Ven 10h–19h · Sam 11h–18h</p>
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto max-w-[1320px] px-6 md:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs opacity-70">
          <p>© {new Date().getFullYear()} Chikory Voyage. Tous droits réservés.</p>
          <p>Immatriculation Atout France IM075XXXXXX · IATA 99-9 9999 9</p>
        </div>
      </div>
    </footer>
  );
}
