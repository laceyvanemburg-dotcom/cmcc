import type { Metadata } from "next";
import Image from "@/components/SiteImage";
import AnimalGrid from "@/components/AnimalGrid";
import { getWebsiteAnimals } from "@/lib/published-animals";
import PricingInquiries from "@/components/PricingInquiries";
import InterestForm from "@/components/InterestForm";

export const metadata: Metadata = { title: "Available Lambs | Cow Mountain Cattle Co" };

export default async function AvailableLambsPage() {
  const lambs = (await getWebsiteAnimals()).filter((animal) => animal.kind === "Lamb");
  return (
    <main>
      <section className="animals-section">
        <div className="collection-heading">
          <div>
            <p className="eyebrow">CMCC Flock</p>
            <h1>Available Lambs</h1>
          </div>
        </div>
        <div className={lambs.length === 0 ? "lamb-collection-intro" : undefined}>
        <div className="lamb-collection-copy">
          <h2>The next generation of Cow Mountain.</h2>
          <p>Our Spring 2027 lamb collection is anticipated to include Valais and Valley-Doll sheep, thoughtfully bred with an emphasis on disposition, conformation and fleece quality.</p>
          <p>We invite prospective families to join our interest list for upcoming availability and flock announcements.</p>
          <a className="button-primary" href="#lamb-interest-list">JOIN THE LAMB INTEREST LIST</a>
        </div>
        {lambs.length === 0 && (
          <figure className="lamb-collection-photo">
            <Image src="/photos/spring-2027.png" alt="Sheep image for the upcoming Spring 2027 lamb collection" width={1254} height={1254} sizes="(max-width: 900px) 90vw, 40vw" />
            <figcaption>Coming Spring 2027</figcaption>
          </figure>
        )}
        </div>
      </section>
      {lambs.length > 0 && <AnimalGrid animals={lambs} title="Meet the lambs" />}
      <PricingInquiries>Our lambs are individually priced, with wethers beginning at $1,000 and ewes beginning at $2,000. Breeding rams are priced individually. Please inquire for specific pricing and availability.</PricingInquiries>
      <section className="interest-section" aria-label="Lamb interest list">
        <InterestForm livestock="Sheep" id="lamb-interest-list" />
      </section>
    </main>
  );
}
