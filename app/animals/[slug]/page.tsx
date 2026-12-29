import type { Metadata } from "next";
import Image from "@/components/SiteImage";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getWebsiteAnimals } from "@/lib/published-animals";
import { animals, type Animal, getChondroStatus } from "@/data/animals";

export function generateStaticParams() {
  return animals.map((animal) => ({ slug: animal.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const catalogue = await getWebsiteAnimals();
  const animal = catalogue.find((entry) => entry.slug === slug);
  return { title: animal ? `${animal.name} | Cow Mountain Cattle Co` : "Animal | Cow Mountain Cattle Co" };
}

function renderParent(catalogue: Animal[], name?: string) {
  if (!name) return "—";
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const parent = catalogue.find((entry) => entry.slug === slug || entry.name.toLowerCase() === name.toLowerCase());
  return parent ? <Link href={`/animals/${parent.slug}`}><strong>{name}</strong></Link> : <strong>{name}</strong>;
}

export default async function AnimalDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const catalogue = await getWebsiteAnimals();
  const animal = catalogue.find((entry) => entry.slug === slug);
  if (!animal) notFound();
  const chondroStatus = getChondroStatus(animal);
  const isBreedingLivestock = animal.kind === "Herd" || animal.kind === "Flock";
  const matchesParent = (name?: string) => !!name && (
    name.trim().toLowerCase() === animal.name.trim().toLowerCase() ||
    name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") === animal.slug
  );
  const offspring = [...new Map([
    ...(animal.offspring || []),
    ...catalogue.filter((entry) => entry.slug !== animal.slug && (matchesParent(entry.sire) || matchesParent(entry.dam))).map((entry) => entry.name),
  ].map((name) => [name.trim().toLowerCase(), name])).values()];

  return (
    <main className="animal-detail">
      <div className="detail-image">
        {animal.status === "Sold" && <span className="detail-sold-banner">Sold</span>}
        <Image src={animal.image || "/animal-placeholder.svg"} alt={`${animal.name} — ${animal.color} ${animal.sex}`} width={800} height={1000} sizes="(max-width: 768px) 100vw, 50vw" priority />
      </div>
      <div className="detail-content">
        <p className="eyebrow">{animal.kind === "Herd" ? "The Herd" : animal.kind === "Flock" ? "The Flock" : animal.kind}</p>
        <h1>{animal.name}</h1>
        {animal.breed && <p className="detail-subtitle">{animal.generation && `${animal.generation} `}{animal.breed} | {animal.sex}</p>}
        <p className="detail-description">{animal.description}</p>
        {animal.availabilityNote && <p className="detail-status">{animal.availabilityNote}</p>}
        <dl className="detail-facts">
          <div><dt>Sex</dt><dd>{animal.sex}</dd></div>
          {animal.birthDate && <div><dt>Born</dt><dd>{animal.birthDate}</dd></div>}
          {animal.tag && <div><dt>Tag</dt><dd>{animal.tag}</dd></div>}
          {animal.color && <div><dt>Color</dt><dd>{animal.color}</dd></div>}
          {animal.birthType && <div><dt>Birth type</dt><dd>{animal.birthType}</dd></div>}
          {animal.registration && <div><dt>Registration</dt><dd>{animal.registration}</dd></div>}
          {animal.generation && <div><dt>Generation</dt><dd>{animal.generation}</dd></div>}
          {animal.kind === "Calf" && animal.anticipatedTransfer && <div><dt>Anticipated transfer</dt><dd>{animal.anticipatedTransfer}</dd></div>}
          {animal.geneticTesting && <div><dt>Genetic testing</dt><dd>{animal.geneticTesting}</dd></div>}
          {animal.highlandPercentage && <div><dt>Highland</dt><dd>{animal.highlandPercentage}</dd></div>}
          {chondroStatus && <div><dt>Chondro status</dt><dd>{chondroStatus}</dd></div>}
        </dl>
        {animal.kind !== "Flock" && <div className="parentage">
          <p className="eyebrow">Pedigree</p>
          <div><span>Sire</span>{renderParent(catalogue, animal.sire)}</div>
          <div><span>Dam</span>{renderParent(catalogue, animal.dam)}</div>
          {offspring.length > 0 && (
            <div>
              <span>Offspring</span>
              {offspring.map((name) => {
                const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
                const calf = catalogue.find((entry) => entry.slug === slug || entry.name.toLowerCase() === name.toLowerCase());
                return calf ? <Link key={name} href={`/animals/${calf.slug}`}><strong>{name}</strong></Link> : <strong key={name}>{name}</strong>;
              })}
            </div>
          )}
        </div>
        }
        {animal.status === "Available" ? (
          <div className="detail-inquiry">
            <p>Interested in welcoming {animal.name} to your farm? We would love to hear from you.</p>
            <a className="button-primary" href={`sms:+18702143865?body=${encodeURIComponent(`Hi! I’d like to inquire about ${animal.name} at Cow Mountain Cattle Co.`)}`}>Inquire About {animal.name}</a>
          </div>
        ) : animal.status === "Sold" || !isBreedingLivestock ? (
          <p className="detail-status">This animal is currently {animal.status.toLowerCase()}.</p>
        ) : null}
        {animal.kind === "Calf" && <Link className="detail-purchasing text-link" href="/purchasing">Explore Our Purchasing Process →</Link>}
        <Link className="detail-back" href={animal.kind === "Calf" ? "/available-calves" : animal.kind === "Lamb" ? "/available-lambs" : animal.kind === "Herd" ? "/herd" : "/flock"}>← Back to collection</Link>
      </div>
    </main>
  );
}
