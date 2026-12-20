import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/privacidad", ...services.map(s => "/servicios/" + s.id), ...projects.map(p => "/obras/" + p.id)];
  return paths.map(path => ({ url: new URL(path, siteUrl).href }));
}
