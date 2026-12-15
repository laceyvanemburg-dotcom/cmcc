import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <main>
      <section className="page-hero"><p className="eyebrow">Mountain View, Arkansas</p><h1>Heritage, intention,<br />and everyday excellence.</h1></section>
      <section className="about-story">
        <div className="about-copy"><p className="eyebrow">Our story</p><h2>Raised beyond the ordinary.</h2><p>Cow Mountain Cattle Co was created around a simple belief: exceptional livestock begin with thoughtful choices. From genetics and early handling to environment and nutrition, every detail is considered.</p><p>We breed for beauty and balance, but never at the expense of disposition. The animals in our care should be sound, confident, and a genuine joy to know.</p></div>
        <div className="about-gallery">
          <div className="about-image"><Image src="/photos/AboutUs.jpeg" alt="Cow Mountain Cattle Co at home" width={1004} height={784} sizes="(max-width: 560px) calc((100vw - 52px) / 2), (max-width: 1250px) 45vw, 563px" /></div>
          <div className="about-image"><Image src="/photos/AUSheep.jpeg" alt="Cow Mountain Cattle Co with a sheep" width={1024} height={768} sizes="(max-width: 560px) calc((100vw - 52px) / 2), (max-width: 1250px) 45vw, 563px" /></div>
        </div>
      </section>
      <section className="values"><p className="eyebrow">The CMCC Difference</p><h2>Quality is never an accident.</h2><div className="value-grid"><article><span>01</span><h3>Intentional breeding</h3><p>Purposeful pairings selected for conformation, disposition, and enduring quality.</p></article><article><span>02</span><h3>Carefully selected genetics</h3><p>Every foundation animal contributes to a more balanced and thoughtful herd.</p></article><article><span>03</span><h3>Exceptional care</h3><p>Consistent handling and attentive daily care begin from the very first day.</p></article></div></section>
      <section className="home-cta"><p className="eyebrow light">Begin the conversation</p><h2>Find the right animal<br />for your place.</h2><Link className="button-light" href="mailto:cowmtncattleco@gmail.com?subject=About%20CMCC">Contact the farm</Link></section>
    </main>
  );
}
