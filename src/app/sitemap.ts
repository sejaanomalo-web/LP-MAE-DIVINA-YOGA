import type { MetadataRoute } from "next";
import { corporateSolutions } from "@/data/corporate";
import { seedEvents } from "@/data/events";

const baseUrl = "https://mae-divina-yoga.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/nossa-casa",
    "/praticas",
    "/eventos",
    "/empresas",
    "/loja",
    "/meditacoes",
    "/contato",
    "/parceiros",
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "" ? 1 : 0.8,
    })),
    ...seedEvents.map((event) => ({
      url: `${baseUrl}/eventos/${event.slug}`,
      ...(event.date ? { lastModified: new Date(`${event.date}T12:00:00Z`) } : {}),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...corporateSolutions.map((item) => ({
      url: `${baseUrl}/empresas/${item.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
