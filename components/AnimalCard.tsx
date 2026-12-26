import Image from "@/components/SiteImage";
import Link from "next/link";
import type { Animal } from "@/data/animals";

export default function AnimalCard({ animal }: { animal: Animal }) {
  const isBreedingLivestock = animal.kind === "Herd" || animal.kind === "Flock";

  return (
    <article className="animal-card">
      <Link prefetch={false} href={`/animals/${animal.slug}`} className="animal-image-wrap" aria-label={`View ${animal.name}`}>
        <Image src={animal.image || "/animal-placeholder.svg"} alt={`${animal.name} — ${animal.color} ${animal.sex}`} width={800} height={1000} sizes="(max-width: 768px) 100vw, 33vw" />
        {(!isBreedingLivestock || animal.status === "Sold") && <span className={`status status-${animal.status.toLowerCase()}`}>{animal.status}</span>}
      </Link>
      <div className="animal-card-body">
        <div>
          <h3><Link prefetch={false} href={`/animals/${animal.slug}`}>{animal.name}</Link></h3>
        </div>
      </div>
      {animal.status === "Available" ? (
        <Link className="text-link" prefetch={false} href={`/animals/${animal.slug}`}>View animal <span>→</span></Link>
      ) : isBreedingLivestock && animal.status !== "Sold" ? (
        <Link className="text-link" prefetch={false} href={`/animals/${animal.slug}`}>View animal <span>→</span></Link>
      ) : (
        <span className="text-link muted">Currently {animal.status.toLowerCase()}</span>
      )}
    </article>
  );
}
