import type { Metadata } from "next";

export const metadata: Metadata = { title: "FAQ" };

const faqs = [
  ["How do I reserve an animal?", "Use the animal detail page or contact the farm directly with the animal’s name. A reservation is confirmed with a written agreement and deposit."],
  ["Can I visit the farm?", "Visits are arranged by appointment so we can prepare the appropriate space and spend focused time answering questions."],
  ["Do you offer transport?", "Transport and pickup arrangements are discussed individually. We will help you plan a safe, appropriate journey home."],
  ["Are health records provided?", "Yes. Each animal receives the appropriate herd-health and recordkeeping attention, with documents available for the buyer."],
  ["What ages do animals leave CMCC?", "Timing varies by species and individual development. We place animals only when we believe they are ready."],
  ["Can I learn more about an animal’s pedigree?", "Yes. Animal pages include sire and dam information. Retained and foundation animals remain visible for easy family reference."],
];

export default function FAQPage() {
  return (
    <main>
      <section className="page-hero"><p className="eyebrow">Frequently Asked</p><h1>Questions & answers.</h1></section>
      <section className="faq-list"><div className="faq-heading"><p className="eyebrow">Before your inquiry</p><h2>Helpful details.</h2></div><div>{faqs.map(([question, answer]) => <details key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</div></section>
      <section className="faq-contact"><p className="eyebrow">Still have a question?</p><h2>We would be glad to hear from you.</h2><a className="button-primary" href="mailto:cowmtncattleco@gmail.com?subject=CMCC%20FAQ%20Inquiry">Contact the farm</a></section>
    </main>
  );
}
