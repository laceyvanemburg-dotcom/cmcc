import type { Metadata } from "next";

export const metadata: Metadata = { title: "FAQ" };

const faqTopics = [
  {
    id: "buying-availability",
    title: "Buying & Availability",
    questions: [
      ["How much do your animals cost?", "Our miniature Highland and HighPark calves begin at $7,000. Sheep wethers begin at $1,000 and ewes at $2,000. Individual pricing reflects genetics, breed percentage, color, markings and other characteristics. Breeding bulls and rams are priced individually."],
      ["How do I reserve an animal?", "Contact us through the animal’s individual profile or directly through the farm. A signed purchase agreement and 50% deposit secure your selected animal. The remaining balance is due prior to transfer."],
      ["Do you maintain a waitlist?", "Our interest lists allow prospective families to receive updates on upcoming calves and lambs. Joining an interest list does not reserve an animal or require a deposit."],
      ["When are animals ready to leave CMCC?", "Transfer dates vary according to species, age, development and individual readiness. Anticipated dates are provided when available. We prioritize a successful transition over a predetermined departure date."],
      ["Do you offer bottle calves?", "Bottle calves may occasionally become available to suitable homes. Raising a bottle calf requires a significant commitment of time, appropriate nutrition and consistent care. We discuss individual needs with each prospective family prior to placement."],
      ["Can I visit the farm?", "Farm visits are arranged by appointment, allowing us to prepare for your visit and provide dedicated time to discuss our animals and breeding program."],
      ["Do you offer transportation?", "Pickup and transportation options are discussed individually. We work with prospective families to establish appropriate arrangements for a safe journey home."],
    ],
  },
  {
    id: "health-pedigree",
    title: "Health & Pedigree",
    questions: [
      ["Are health records provided?", "Yes. Each animal receives the appropriate herd-health and recordkeeping attention, with documents available for the buyer."],
      ["Can I learn more about an animal’s pedigree?", "Yes. Animal pages include sire and dam information. Retained and foundation animals remain visible for easy family reference."],
    ],
  },
];

export default function FAQPage() {
  return (
    <main>
      <section className="page-hero"><p className="eyebrow">Frequently Asked</p><h1>Questions &amp; answers.</h1></section>
      <section className="faq-list">
        <div className="faq-heading"><p className="eyebrow">Before your inquiry</p><h2>Helpful details.</h2></div>
        <div>
          {faqTopics.map((topic) => (
            <section className="faq-topic" key={topic.id} aria-labelledby={topic.id}>
              <h3 id={topic.id}>{topic.title}</h3>
              {topic.questions.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}<span aria-hidden="true">+</span></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </section>
          ))}
        </div>
      </section>
      <section className="faq-contact"><p className="eyebrow">Still have a question?</p><h2>We would be glad to hear from you.</h2><a className="button-primary" href="sms:+18702143865">Text the farm</a></section>
    </main>
  );
}
