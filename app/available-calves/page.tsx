import type { Metadata } from "next";
import AnimalGrid from "@/components/AnimalGrid";
import { availableCalves } from "@/data/animals";

export const metadata: Metadata = { title: "Available Calves | Cow Mountain Cattle Co" };

export default function AvailableCalvesPage() {
  return <main><AnimalGrid animals={availableCalves} title="Available Calves" introduction={
    <>
      <h2>The CMCC Collection</h2>
      <p>Our miniature Highland and HighPark calves are individually priced beginning at $7,000. Pricing reflects genetics, Highland percentage, color, markings, chondro status and individual characteristics.</p>
      <p>Explore our current collection to discover the animals, pedigrees and personalities that make each calf extraordinary.</p>
    </>
  } /></main>;
}
