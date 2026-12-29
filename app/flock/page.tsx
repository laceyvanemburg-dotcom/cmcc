import type { Metadata } from "next";
import AnimalGrid from "@/components/AnimalGrid";
import { getWebsiteAnimals } from "@/lib/published-animals";

export const metadata: Metadata = {
  title: "Valais & Valley-Doll Sheep | Cow Mountain Cattle Co",
  description: "Valais sheep and Valley-Doll sheep thoughtfully raised in the Ozarks, including our growing United States breed-up program.",
};

export default async function FlockPage() {
  const flock = (await getWebsiteAnimals())
    .filter((animal) => animal.kind === "Flock")
    .sort((a, b) => Number(b.sex.toLowerCase() === "ram") - Number(a.sex.toLowerCase() === "ram"));
  return (
    <main>
      <section className="page-hero">
        <p className="eyebrow">The CMCC Flock</p>
        <h1>Valais sheep.<br />Valley-Doll sheep.</h1>
      </section>

      <section className="brand-intro flock-intro">
        <p className="eyebrow">Distinctive by nature</p>
        <h2>Thoughtfully established.<br />Lovingly raised.</h2>
        <p>Our flock reflects a careful approach to temperament, fleece quality, and foundational genetics. We raise Valais sheep and Valley-Doll sheep with a commitment to sound structure and enduring character.</p>
      </section>

      <section className="flock-program">
        <article>
          <p className="eyebrow">Valais Sheep</p>
          <h2>Preserving a rare heritage.</h2>
          <p>Valais sheep are known for their expressive face, distinctive color markings, and naturally managed look. Our Valais program supports responsible breed-up efforts and the continued growth of the breed in the United States.</p>
        </article>
        <article>
          <p className="eyebrow">Valley-Doll Sheep</p>
          <h2>Intentional crossbreeding.</h2>
          <p>Valley-Doll sheep combine Valais and Babydoll genetics. The resulting smaller-frame sheep are thoughtfully bred for disposition, conformation, fleece quality, and the future of our flock.</p>
        </article>
      </section>

      <AnimalGrid animals={flock} title="Meet the Flock" showFilters={false} />
    </main>
  );
}
