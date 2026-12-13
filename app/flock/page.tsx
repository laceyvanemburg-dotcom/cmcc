import type { Metadata } from "next";
import AnimalGrid from "@/components/AnimalGrid";
import { flock } from "@/data/animals";

export const metadata: Metadata = { title: "The Flock | Cow Mountain Cattle Co" };

export default function FlockPage() {
  return (
    <main>
      <h1>Welcome to Our Flock</h1>
      <p>
        Here at Cow Mountain Cattle Co, we take pride in raising some of the finest
        Valais and Valley-Doll sheep. Our commitment to quality and animal
        husbandry is evident in every aspect of our farm. Browse through our
        gallery to see the beauty and diversity of our flock.
      </p>
      <AnimalGrid animals={flock} title="Valais & Valley-Doll Flock" />
    </main>
  );
}
