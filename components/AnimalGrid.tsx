"use client";

import { useState, type ReactNode } from "react";
import type { Animal, AnimalStatus } from "@/data/animals";
import AnimalCard from "./AnimalCard";

export default function AnimalGrid({ animals, title, showFilters = true, introduction }: { animals: Animal[]; title: string; showFilters?: boolean; introduction?: ReactNode }) {
  const [filter, setFilter] = useState<"All" | AnimalStatus>("All");
  const filtered = !showFilters || filter === "All" ? animals : animals.filter((animal) => animal.status === filter);

  return (
    <section className="animals-section">
      <div className={`collection-heading${introduction ? " collection-heading-with-intro" : ""}`}>
        <div>
          {!introduction && <p className="eyebrow">CMCC Collection</p>}
          <h1>{title}</h1>
          {introduction && <div className="collection-description">{introduction}</div>}
        </div>
        {showFilters && (
          <div className="filters" aria-label="Filter animals">
            {["All", "Available", "Reserved", "Retained", "Sold"].map((option) => (
              <button key={option} type="button" className={filter === option ? "active" : ""} onClick={() => setFilter(option as "All" | AnimalStatus)}>{option}</button>
            ))}
          </div>
        )}
      </div>
      <div className="animal-grid">
        {filtered.map((animal) => <AnimalCard key={animal.slug} animal={animal} />)}
      </div>
    </section>
  );
}
