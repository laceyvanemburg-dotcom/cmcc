import type { ReactNode } from "react";

export default function PricingInquiries({ children }: { children: ReactNode }) {
  return (
    <section className="pricing-inquiries" aria-labelledby="pricing-inquiries-heading">
      <h2 id="pricing-inquiries-heading">Pricing &amp; Inquiries</h2>
      <p>{children}</p>
    </section>
  );
}
