import type { APIRoute } from "astro";
import { noticias } from "../datos/noticias";
import { sectores } from "../datos/sectores";

export const GET: APIRoute = ({ site }) => {
  const base = site?.origin ?? "https://auditel.com.pe";

  const estaticas = [
    "/",
    "/innovacion/",
    "/innovacion/automatizacion/",
    "/innovacion/camino-6g/",
    "/innovacion/redes-ia/",
    "/innovacion/tecnologias-cuanticas/",
    "/nosotros/",
    "/nosotros/carreras/",
    "/nosotros/sostenibilidad/",
    "/noticias/",
    "/sectores/",
    "/soluciones/",
    "/soluciones/ciudades-inteligentes/",
    "/soluciones/proveedores-servicios/",
    "/soluciones/sector-publico/",
    "/soluciones/telecomunicaciones/",
    "/contacto",
  ];

  const urls = [
    ...estaticas.map((p) => `${base}${p}`),
    ...noticias.map((n) => `${base}/noticias/${n.slug}`),
    ...sectores.map((s) => `${base}/sectores/${s.id}`),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
