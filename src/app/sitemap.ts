import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { site } from "@/content/site";

export const dynamic = "force-static";

/** Empty until NEXT_PUBLIC_SITE_URL is set, because sitemap entries must be absolute URLs. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.url) return [];
  return [{ url: site.url }, ...services.map((s) => ({ url: `${site.url}/services/${s.slug}` }))];
}
