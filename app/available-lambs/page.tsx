import type { Metadata } from "next";
import InterestForm from "@/components/InterestForm";

export const metadata: Metadata = { title: "Available Lambs | Cow Mountain Cattle Co" };

export default function AvailableLambsPage() {
  return (
    <main>
      <section className="animals-section">
        <div className="collection-heading">
          <div>
            <p className="eyebrow">CMCC Flock</p>
            <h1>Available Lambs</h1>
          </div>
        </div>
        <div className="lamb-collection-copy">
          <h2>The next generation of Cow Mountain.</h2>
          <p>Our Spring 2027 lamb collection is anticipated to include Valais and Valley-Doll sheep, thoughtfully bred with an emphasis on disposition, conformation and fleece quality.</p>
          <p>Wethers beginning at $1,000.<br />Ewes beginning at $2,000.</p>
          <p>Individual pricing reflects breed percentage, genetics, markings and breeding quality. Breeding rams are priced individually.</p>
          <p>We invite prospective families to join our interest list for upcoming availability and flock announcements.</p>
          <a className="button-primary" href="#lamb-interest-list">JOIN THE LAMB INTEREST LIST</a>
        </div>
      </section>
      <section className="interest-section" aria-label="Lamb interest list">
        <InterestForm livestock="Sheep" id="lamb-interest-list" />
      </section>
    </main>
  );
}
