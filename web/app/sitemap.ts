import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-config";

const PUBLIC_PATHS = [
  { path: "", priority: 1 },
  { path: "/condominios", priority: 0.85 },
  { path: "/empresas", priority: 0.85 },
  { path: "/parcerias", priority: 0.85 },
  { path: "/verificar", priority: 0.85 },
  { path: "/regulamento", priority: 0.8 },
  { path: "/guias", priority: 0.75 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return PUBLIC_PATHS.map((entry) => ({
    url: `${SITE_URL}${entry.path}`,
    lastModified,
    changeFrequency: "monthly",
    priority: entry.priority,
  }));
}
