import type { Metadata } from "next";
import AnimalGrid from "@/components/AnimalGrid";
import { availableCalves } from "@/data/animals";

export const metadata: Metadata = { title: "Available Calves | Cow Mountain Cattle Co" };

export default function AvailableCalvesPage() {
  return <main><AnimalGrid animals={availableCalves} title="Available Calves" /></main>;
}
