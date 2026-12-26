import type { Metadata } from "next";
import Image from "@/components/SiteImage";
import Link from "next/link";
import livestockGuardians from "@/public/photos/livestock-guardians.jpeg";
import runningVRBrand from "@/public/photos/running-vr-brand.png";

export const metadata: Metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <main>
      <section className="page-hero"><p className="eyebrow">Mountain View, Arkansas</p><h1>Heritage, intention,<br />and everyday excellence.</h1></section>
      <section className="about-story">
        <div className="about-copy"><p className="eyebrow">Our story</p><h2>Raised beyond the ordinary.</h2><p>Cow Mountain Cattle Co was created around a simple belief: exceptional livestock begin with thoughtful choices. From genetics and early handling to environment and nutrition, every detail is considered.</p><p>We breed for beauty and balance, but never at the expense of disposition. The animals in our care should be sound, confident, and a genuine joy to know.</p></div>
      </section>
      <section className="about-family" aria-labelledby="family-heading">
        <div className="about-copy">
          <p className="eyebrow">The family behind Cow Mountain</p>
          <h2 id="family-heading">Rooted in family. Raised with purpose.</h2>
          <p>Nestled in the hills of the Arkansas Ozarks, Cow Mountain Cattle Co. is our family-owned breeding program in Mountain View, Arkansas. Our love of distinctive livestock is woven into everyday life on the farm, from early morning feedings to welcoming each new arrival.</p>
          <p>Behind every animal is a family that genuinely loves what it does.</p>
          <p className="family-signature">Aaron, Lacey, Layla &amp; Savvy</p>
        </div>
        <div className="about-family-photo">
          <Image src="/photos/AboutUs.jpeg" alt="The family behind Cow Mountain Cattle Co" width={842} height={880} sizes="(max-width: 700px) calc(100vw - 40px), (max-width: 845px) 90vw, 760px" />
        </div>
      </section>
      <section className="about-legacy" aria-labelledby="legacy-heading">
        <div>
          <h2 id="legacy-heading">A Legacy Carried Forward</h2>
          <p>The story of Cow Mountain Cattle Co. began long before our first Highland calf. Lacey’s maternal grandparents, Van and Sharon Rosa, raised Santa Gertrudis cattle on Cow Mountain and at their home, taking pride in exceptional genetics and their cattle breeding program.</p>
          <p>Our Running VR brand, named for Lacey’s grandfather, Van Rosa, carries their legacy forward. Today, our family continues that tradition in the Arkansas Ozarks, raising miniature Highland and HighPark cattle and a carefully selected flock of sheep.</p>
          <p>The breeds may have changed, but our family’s commitment to quality and the land remains.</p>
        </div>
        <Image className="about-legacy-brand" src={runningVRBrand} alt="The Running VR brand, named for Van Rosa" sizes="(max-width: 700px) 70vw, 320px" />
      </section>
      <div className="about-farm-life">
        <section aria-labelledby="guardians-heading">
          <p className="eyebrow">Behind the herd</p>
          <h2 id="guardians-heading">The guardians of Cow Mountain.</h2>
          <p>Not every member of Cow Mountain wears horns or a fleece. Charlie and Esther, our livestock guardian dogs, watch over the herd and flock. Loyal, attentive and always nearby, they are an important part of life on the farm.</p>
          <Image className="about-farm-photo" src={livestockGuardians} alt="Charlie and Esther, the livestock guardian dogs at Cow Mountain" sizes="(max-width: 700px) calc(100vw - 40px), (max-width: 1250px) 43vw, 533px" />
        </section>
        <section aria-labelledby="cottage-heading">
          <p className="eyebrow">The Cow Mountain experience</p>
          <h2 id="cottage-heading">Little details. Lasting memories.</h2>
          <p>Inspired by our beloved bottle baby, Glinda, the Calf Cottage was built by our family with the same care and intention that define Cow Mountain. It’s a little corner of the farm created especially for our smallest residents, and a reflection of how much these animals mean to us.</p>
          <Image className="about-farm-photo" src="/photos/calf-cottage.png" alt="The Calf Cottage at Cow Mountain, with a calf peeking through the open door" width={1155} height={1362} sizes="(max-width: 700px) calc(100vw - 40px), (max-width: 1250px) 43vw, 533px" />
        </section>
      </div>
      <section className="values"><p className="eyebrow">The CMCC Difference</p><h2>Quality is never an accident.</h2><div className="value-grid"><article><span>01</span><h3>Intentional breeding</h3><p>Purposeful pairings selected for conformation, disposition, and enduring quality.</p></article><article><span>02</span><h3>Carefully selected genetics</h3><p>Every foundation animal contributes to a more balanced and thoughtful herd.</p></article><article><span>03</span><h3>Exceptional care</h3><p>Consistent handling and attentive daily care begin from the very first day.</p></article></div></section>
      <section className="home-cta"><p className="eyebrow light">Begin the conversation</p><h2>Find the right animal<br />for your place.</h2><Link className="button-light" href="sms:+18702143865">Text the farm</Link></section>
    </main>
  );
}
