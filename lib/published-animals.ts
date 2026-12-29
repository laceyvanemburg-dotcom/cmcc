import { cache } from "react";
import { connection } from "next/server";
import { animals as localAnimals, getChondroStatus, type Animal } from "@/data/animals";

// Keep withdrawn website profiles hidden even if an older HerdMind publication remains.
const withdrawnSlugs = new Set(["blanche"]);

const statuses = ["Available", "Reserved", "Retained", "Sold"];
const kinds = ["Calf", "Lamb", "Herd", "Flock"];
const optionalFields = ["sire", "dam", "chondroStatus", "highlandPercentage", "availabilityNote", "price", "anticipatedTransfer", "geneticTesting", "generation", "breed", "birthType", "registration", "tag"] as const;

export function animalIntegration() {
  const endpoint = process.env.HERDMIND_ANIMALS_URL;
  const token = process.env.HERDMIND_WEBSITE_TOKEN;
  if (!endpoint && !token) return null;
  if (!endpoint || !token || token.length < 32) throw new Error("Animal publishing configuration is incomplete");
  const url = new URL(endpoint);
  if (url.protocol !== "https:" && !(process.env.NODE_ENV !== "production" && url.hostname === "localhost")) throw new Error("Animal feed must use HTTPS");
  if (!url.pathname.endsWith("/integrations/cmcc/animals") || url.search || url.hash || url.username || url.password) throw new Error("Invalid animal feed URL");
  return { endpoint: url.toString(), token };
}

export function parsePublishedAnimal(value: unknown): Animal {
  if (!value || typeof value !== "object") throw new Error("Invalid public animal");
  const row = value as Record<string, unknown>;
  for (const field of ["slug", "name", "kind", "status", "sex", "birthDate", "color", "description", "image"]) {
    if (typeof row[field] !== "string" || (row[field] as string).length > (field === "description" ? 4000 : 300)) throw new Error("Invalid public animal field");
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(row.slug as string) || !row.name || !row.description || !statuses.includes(row.status as string) || !kinds.includes(row.kind as string)) throw new Error("Invalid public animal identity");
  const image = row.image as string;
  if (image && !(/^\/photos\/[a-z0-9][a-z0-9 ._()-]*\.(?:jpe?g|png|webp)$/i.test(image) && !image.includes("..")) && !/^\/api\/animal-images\/[a-f0-9]{64}$/.test(image)) throw new Error("Invalid public image");
  const animal: Animal = {
    slug: row.slug as string, name: row.name as string, kind: row.kind as Animal["kind"],
    status: row.status as Animal["status"], sex: row.sex as string, birthDate: row.birthDate as string,
    color: row.color as string, description: row.description as string, image,
  };
  for (const field of optionalFields) {
    if (row[field] !== undefined && (typeof row[field] !== "string" || (row[field] as string).length > 1000)) throw new Error("Invalid public detail");
    animal[field] = (row[field] as string | undefined) || "";
  }
  if (row.offspring !== undefined && (!Array.isArray(row.offspring) || row.offspring.length > 100 || row.offspring.some((name) => typeof name !== "string" || name.length > 120))) throw new Error("Invalid offspring");
  animal.offspring = (row.offspring as string[] | undefined) || [];
  animal.featured = row.featured === true;
  return animal;
}

export function mergePublishedAnimals(local: Animal[], published: Animal[]) {
  const merged = new Map(local.map((animal) => [animal.slug, animal]));
  const seen = new Set<string>();
  for (const animal of published) {
    if (seen.has(animal.slug)) throw new Error("Duplicate public profile URL");
    seen.add(animal.slug);
    merged.set(animal.slug, animal);
  }
  const rank = { Available: 0, Reserved: 1, Retained: 2, Sold: 3 };
  return [...merged.values()]
    .filter((animal) => !withdrawnSlugs.has(animal.slug))
    // Older published copy still describes Hermione as retained.
    .map((animal) => animal.slug === "hermione"
      ? { ...animal, description: animal.description.replace(/\bretained\s+/gi, "") }
      : animal)
    .map((animal) => animal.slug === "aspen" && !/blue eyes/i.test(animal.description)
      ? { ...animal, description: `${animal.description.trim()} She has stunning blue eyes.` }
      : animal)
    .map((animal) => animal.slug === "showgirl" ? { ...animal, sire: "Outside sire" } : animal)
    .map((animal) => localAnimals.some((entry) => entry.slug === animal.slug && entry.kind === "Herd")
      ? { ...animal, chondroStatus: getChondroStatus(animal) }
      : animal)
    .sort((a, b) => rank[a.status] - rank[b.status]);
}

export const getWebsiteAnimals = cache(async (): Promise<Animal[]> => {
  const integration = animalIntegration();
  if (!integration) return localAnimals;
  // Published profiles must be current on navigation, including photo changes.
  // Keep only React's per-request memoization; do not reuse older page/feed caches.
  await connection();
  const response = await fetch(integration.endpoint, {
    headers: { Authorization: `Bearer ${integration.token}` },
    cache: "no-store", signal: AbortSignal.timeout(15000), redirect: "error",
  });
  if (!response.ok) throw new Error("Published animal feed is temporarily unavailable");
  const data = await response.json();
  if (!data || data.schemaVersion !== 1 || !Array.isArray(data.animals) || data.animals.length > 2000) throw new Error("Invalid published animal feed");
  return mergePublishedAnimals(localAnimals, data.animals.map(parsePublishedAnimal));
});
