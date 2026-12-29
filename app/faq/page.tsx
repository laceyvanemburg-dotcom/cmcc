import type { Metadata } from "next";

export const metadata: Metadata = { title: "FAQ" };

const faqTopics = [
  {
    id: "buying-availability",
    title: "Buying & Availability",
    questions: [
      ["How much do your animals cost?", "Our miniature Highland and HighPark calves begin at $6,000. Sheep wethers begin at $1,000 and ewes at $2,000. Individual pricing reflects genetics, breed percentage, color, markings and other characteristics. Breeding bulls and rams are priced individually."],
      ["How do I reserve an animal?", "Contact us through the animal’s individual profile or directly through the farm. A signed purchase agreement and 50% deposit secure your selected animal. The remaining balance is due prior to transfer."],
      ["Do you maintain a waitlist?", "Our interest lists allow prospective families to receive updates on upcoming calves and lambs. Joining an interest list does not reserve an animal or require a deposit."],
      ["When are animals ready to leave CMCC?", "Transfer dates vary according to species, age, development and individual readiness. Anticipated dates are provided when available. We prioritize a successful transition over a predetermined departure date."],
      ["Do you offer bottle calves?", "Bottle calves may occasionally become available to suitable homes. Raising a bottle calf requires a significant commitment of time, appropriate nutrition and consistent care. We discuss individual needs with each prospective family prior to placement."],
      ["Can I visit the farm?", "Farm visits are arranged by appointment, allowing us to prepare for your visit and provide dedicated time to discuss our animals and breeding program."],
      ["Do you offer transportation?", "Pickup and transportation options are discussed individually. We work with prospective families to establish appropriate arrangements for a safe journey home."],
    ],
  },
  {
    id: "genetics-ownership",
    title: "Genetics & Ownership",
    questions: [
      ["What is the difference between a miniature Highland and a HighPark?", "Highlands are known for their distinctive coat and traditional Highland characteristics. HighPark cattle incorporate Highland genetics alongside other ancestry, often resulting in distinctive white or patterned coats. We identify each animal’s documented Highland percentage and individual characteristics on its profile."],
      ["Why do some of your cattle have 75% Highland genetics rather than 100%?", "Our breeding goals extend beyond breed percentage alone. We intentionally select genetics for disposition, conformation, coat quality, size and individual characteristics. Thoughtful crossbreeding allows us to develop distinctive miniature cattle while preserving the Highland qualities we value."],
      ["What does chondro positive or negative mean?", "Chondro refers to an inherited condition affecting skeletal development. A single copy of certain chondrodysplasia-associated genetic variants can result in shorter stature. Responsible breeding requires careful consideration of genetic status; pairing two carriers of the same relevant variant can result in a fatal developmental condition. Confirmed results are distinguished from suspected or pending status."],
      ["How large will my miniature calf become?", "Mature size is influenced by genetics, nutrition and individual development. Available parental measurements and genetic information can help inform expectations, but no calf’s exact mature height or weight can be guaranteed."],
      ["What is the difference between Valais and Valley-Doll sheep?", "Our Valais program supports the breed-up of Valais sheep. Valley-Doll sheep combine Valais and Babydoll genetics with an emphasis on smaller frame, disposition, fleece and conformation. Individual generation and breed percentages are provided when documented."],
      ["Are health and genetic records provided?", "Available health records and confirmed genetic testing information are provided to buyers. Registration and pedigree documentation vary by animal and are discussed during the purchasing process."],
      ["Can I learn more about an animal’s pedigree?", "Individual profiles include available sire and dam information. Foundation and retained animals remain visible for pedigree reference. Additional documented information is available upon inquiry."],
      ["Can I keep just one miniature cow or sheep?", "Cattle and sheep are social livestock and thrive with appropriate companions of their own species. We encourage prospective owners to have a companionship plan in place before bringing an animal home."],
      ["What do miniature cattle and sheep need to thrive?", "A smaller frame does not mean smaller responsibilities. Appropriate fencing, shelter, nutrition, clean water, companionship and routine veterinary care are essential. We encourage prospective families to prepare facilities and establish a relationship with a livestock veterinarian before bringing an animal home."],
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
