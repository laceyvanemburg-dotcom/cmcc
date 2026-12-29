import InterestForm from "@/components/InterestForm";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Purchasing" };

export default function PurchasingPage() {
  return (
    <main>
      <section className="page-hero">
        <p className="eyebrow">Purchasing at CMCC</p>
        <h1>A thoughtful purchase.<br />A lasting partnership.</h1>
      </section>
      <section className="process">
        <div>
          <p className="eyebrow">The process</p>
          <h2>From inquiry to arrival.</h2>
        </div>
        <ol>
          <li><span>01</span><div><h3>Connect</h3><p>Share which animal you are considering, your goals and the environment you have prepared. We welcome questions about genetics, temperament, availability and individual pricing.</p></div></li>
          <li><span>02</span><div><h3>Reserve</h3><p>A signed purchase agreement and a 50% deposit secure your selected animal. Reservation is confirmed once both are received.</p></div></li>
          <li><span>03</span><div><h3>Prepare</h3><p>Together, we establish the anticipated transfer date, transportation arrangements and care considerations. The remaining balance is due prior to transfer.</p></div></li>
          <li><span>04</span><div><h3>Welcome home</h3><p>When your animal is ready, we coordinate a thoughtful transition with available health and genetic records, care guidance and continued access to our farm for questions.</p></div></li>
        </ol>
      </section>
      <section className="purchase-notes">
        <h2>Before you inquire</h2>
        <div>
          <p><strong>Availability</strong><br />Available, reserved and retained animals are identified within our collection. Anticipated transfer dates reflect individual development and readiness.</p>
          <p><strong>Pricing</strong><br />Miniature Highland and HighPark calves begin at $6,000. Sheep wethers begin at $1,000 and ewes at $2,000. Individual animals are priced according to genetics and other distinguishing characteristics.</p>
          <p><strong>Deposits</strong><br />A 50% deposit and signed agreement are required to reserve an animal. Specific terms are outlined in the individual purchase agreement.</p>
          <p><strong>Transport</strong><br />Pickup and transportation arrangements are discussed individually, with the animal’s welfare and a safe journey home as our priorities.</p>
        </div>
        <Link className="button-primary" href="sms:+18702143865">BEGIN THE CONVERSATION</Link>
      </section>
      <section className="interest-section" aria-labelledby="purchasing-interest-heading">
        <div className="interest-copy">
          <h2 id="purchasing-interest-heading">Planning a future addition?</h2>
          <p>Tell us what you’re looking for, and we’ll keep you in mind as animals become available.</p>
        </div>
        <InterestForm id="purchasing-interest-list" />
      </section>
    </main>
  );
}
