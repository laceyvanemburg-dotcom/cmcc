import type { Metadata } from "next";
import PricingInquiries from "@/components/PricingInquiries";
import InterestForm from "@/components/InterestForm";
import AnimalGrid from "@/components/AnimalGrid";
import { getWebsiteAnimals } from "@/lib/published-animals";

export const metadata: Metadata = { title: "Available Calves | Cow Mountain Cattle Co" };

export default async function AvailableCalvesPage() {
  const availableCalves = (await getWebsiteAnimals()).filter((animal) => animal.kind === "Calf");
  return <main><AnimalGrid animals={availableCalves} title="Available Calves" introduction={
    <>
      <h2>The CMCC Collection</h2>
      <p>Explore our current collection to discover the animals, pedigrees and personalities that make each calf extraordinary.</p>
    </>
  } />
    <PricingInquiries>Our miniature Highland and HighPark calves are individually priced, beginning at $7,000. Pricing reflects each calf’s unique characteristics, genetics and lineage. We welcome inquiries about individual calves.</PricingInquiries>
    <section className="interest-section" aria-labelledby="calf-interest-heading">
      <div className="interest-copy">
        <h2 id="calf-interest-heading">Anticipating something extraordinary.</h2>
        <p>Looking for a particular color, genetic combination or future addition to your herd? Join our calf interest list to receive updates as new calves become available.</p>
        <a className="button-primary" href="#calf-interest-list">JOIN THE CALF INTEREST LIST</a>
      </div>
      <InterestForm livestock="Cattle" id="calf-interest-list" />
    </section>
  </main>;
}
