import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Purchasing" };

export default function PurchasingPage() {
  return (
    <main>
      <section className="page-hero"><p className="eyebrow">Purchasing at CMCC</p><h1>A thoughtful purchase.<br />A lasting partnership.</h1></section>
      <section className="process"><div><p className="eyebrow">The process</p><h2>From inquiry to arrival.</h2></div><ol><li><span>01</span><div><h3>Connect</h3><p>Share which animal you are considering and what you are looking for in your herd or flock.</p></div></li><li><span>02</span><div><h3>Reserve</h3><p>When mutually agreed, a reservation deposit secures the animal and the next steps.</p></div></li><li><span>03</span><div><h3>Prepare</h3><p>We provide guidance on timing, transport, health records, care, and final payment.</p></div></li><li><span>04</span><div><h3>Welcome home</h3><p>Animals leave CMCC with clear records and direct access to ongoing farm support.</p></div></li></ol></section>
      <section className="purchase-notes"><h2>Before you inquire</h2><div><p><strong>Availability</strong><br />Reserved and retained animals remain visible for transparency and pedigree reference.</p><p><strong>Transport</strong><br />Pickup details and delivery options are discussed individually for every placement.</p><p><strong>Deposits</strong><br />A written agreement and deposit are required to hold an animal.</p></div><Link className="button-primary" href="mailto:cowmtncattleco@gmail.com?subject=CMCC%20Purchase%20Inquiry">Start an inquiry</Link></section>
    </main>
  );
}
