import type { MetadataRoute } from "next";
import { OFFICES } from "@/data/offices";
import { SERVICES } from "@/data/services";
import { DEPARTMENTS } from "@/data/departments";

const BASE = "https://civicfind.example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/offices`, changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE}/map`, changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE}/services`, changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE}/departments`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE}/updates`, changeFrequency: "daily", priority: 0.7 },
    { url: `${BASE}/emergency`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${BASE}/where-should-i-go`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE}/ai`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE}/about`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${BASE}/accessibility`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${BASE}/terms`, changeFrequency: "yearly", priority: 0.2 }
  ];

  const offices: MetadataRoute.Sitemap = OFFICES.map((o) => ({
    url: `${BASE}/offices/${o.slug}`,
    changeFrequency: "weekly",
    priority: 0.6,
    lastModified: new Date(o.verification.lastUpdated)
  }));

  const services: MetadataRoute.Sitemap = SERVICES.map((s) => ({
    url: `${BASE}/services/${s.slug}`,
    changeFrequency: "weekly",
    priority: 0.7,
    lastModified: new Date(s.lastVerified)
  }));

  const departments: MetadataRoute.Sitemap = DEPARTMENTS.map((d) => ({
    url: `${BASE}/departments/${d.slug}`,
    changeFrequency: "monthly",
    priority: 0.5
  }));

  return [...staticRoutes, ...offices, ...services, ...departments];
}
