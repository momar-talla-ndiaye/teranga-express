import { createFileRoute } from "@tanstack/react-router";
import { cities } from "@/lib/data/routes";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const base = "https://teranga-express.sn";
        const staticUrls = ["/", "/destinations", "/tarifs", "/about", "/faq", "/contact", "/legal"];
        const urls = [
          ...staticUrls.map((u) => `<url><loc>${base}${u}</loc></url>`),
          ...cities.map((c) => `<url><loc>${base}/destinations#${c.slug}</loc></url>`),
        ].join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml" } });
      },
    },
  },
});
