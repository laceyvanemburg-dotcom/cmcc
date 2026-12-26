import type { Metadata } from "next";
import AnimalGrid from "@/components/AnimalGrid";
import { getWebsiteAnimals } from "@/lib/published-animals";

export const metadata: Metadata = { title: "The Herd | Cow Mountain Cattle Co" };

export default async function HerdPage() {
  const herd = (await getWebsiteAnimals()).filter((animal) => animal.kind === "Herd");
  return <main><AnimalGrid animals={herd} title="Miniature Highland & HighPark Herd" showFilters={false} /></main>;
}
