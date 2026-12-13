import type { Metadata } from "next";
import AnimalGrid from "@/components/AnimalGrid";
import { herd } from "@/data/animals";

export const metadata: Metadata = { title: "The Herd | Cow Mountain Cattle Co" };

export default function HerdPage() {
  return <main><AnimalGrid animals={herd} title="Miniature Highland & HighPark Herd" showFilters={false} /></main>;
}
