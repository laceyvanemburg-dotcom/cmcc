import type { Metadata } from "next";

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
        <div className="brand-intro">
          <p className="eyebrow">Next Flock Update</p>
          <h2>Coming Spring 2027.</h2>
          <p>Our next available lambs will be announced here in Spring 2027. Inquiries are welcome in the meantime.</p>
        </div>
      </section>
    </main>
  );
}
