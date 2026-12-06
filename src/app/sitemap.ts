import type { MetadataRoute } from "next";
import { SITE_URL } from "./seo";

// Required for `output: "export"`: emit sitemap.xml at build time.
export const dynamic = "force-static";

// Pages marked noindex are intentionally left out.
const routes: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/resume/", priority: 0.8 },
  { path: "/showcase/", priority: 0.7 },
  { path: "/showcase/brand/", priority: 0.4 },
  { path: "/contacts/", priority: 0.6 },
  { path: "/goat/", priority: 0.3 },
  { path: "/privacy/", priority: 0.1 },
  { path: "/accessibility/", priority: 0.1 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority }) => ({
    url: new URL(path, SITE_URL).toString(),
    changeFrequency: "monthly",
    priority,
  }));
}
