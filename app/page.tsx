import InterestForm from "@/components/InterestForm";
import Image from "@/components/SiteImage";
import Link from "next/link";

const footerStyle = {
  minHeight: 118,
  borderTop: "3px solid #3b342d",
  padding: "28px 32px 34px",
};

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-image">
          <Image src="/photos/Parker.jpeg" alt="Parker at Cow Mountain Cattle Co" fill priority sizes="100vw" />
        </div>
        <div className="hero-copy">
          <p className="eyebrow light">Mountain View, Arkansas</p>
          <h1>Small in stature.<br /><em>Extraordinary by nature.</em></h1>
          <p className="hero-description">Miniature Highland &amp; HighPark cattle. Valais &amp; Valley-Doll sheep. Thoughtfully raised in the Arkansas Ozarks.</p>
          <div className="hero-actions">
            <Link className="button-light" href="/available-calves">View available calves</Link>
            <Link className="text-link-light" href="/about">Discover CMCC <span>→</span></Link>
          </div>
        </div>
      </section>

      <section className="brand-intro">
        <p className="eyebrow">Intentional by design</p>
        <h2>Thoughtfully bred.<br />Lovingly raised.</h2>
        <p>Our herd is composed of Miniature Highland and HighPark cattle, with a flock of Valais sheep and Valley-Doll sheep shaped by thoughtful selection and careful stewardship.</p>
      </section>

      <section className="feature-band">
        <div className="feature-image">
          <Image src="/photos/quality.png" alt="Intentional breeding and exceptional care at Cow Mountain Cattle Co" width={800} height={1000} sizes="(max-width: 768px) 100vw, 50vw" />
        </div>
        <div className="feature-copy">
          <p className="eyebrow">The CMCC Difference</p>
          <h2>Quality is never an accident.</h2>
          <p>Intentional breeding.<br />Carefully selected genetics.<br />Exceptional care from the very beginning.</p>
          <Link className="text-link" href="/about">Our breeding philosophy <span>→</span></Link>
        </div>
      </section>

      <section className="collections">
        <div className="collection-intro">
          <p className="eyebrow">Explore CMCC</p>
          <h2>Raised with purpose.</h2>
        </div>
        <div className="collection-cards">
          <Link href="/available-calves" className="collection-card">
            <div className="collection-image"><Image src="/photos/Billie.png" alt="Billie, Highland heifer calf" fill sizes="(max-width: 768px) 100vw, 50vw" /></div>
            <div style={footerStyle}><p>Current collection</p><h3>Available Calves</h3><span>View collection →</span></div>
          </Link>
          <Link href="/available-lambs" className="collection-card">
            <div className="collection-image">
              <Image src="/photos/spring-2027.png" alt="Coming Spring 2027 — Available Lambs" fill sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
            <div style={footerStyle}><p>Available Lambs</p><h3>Coming Spring 2027</h3><span>View collection →</span></div>
          </Link>
        </div>
      </section>

      <section className="home-cta">
        <p className="eyebrow light">Exceptional cattle. Intentional breeding.</p>
        <h2>Rooted in the Ozarks.<br />Raised with purpose.</h2>
        <Link className="button-light" href="sms:+18702143865">Text the farm</Link>
      </section>
      <section className="interest-section" aria-labelledby="home-interest-heading">
        <div className="interest-copy">
          <h2 id="home-interest-heading">Planning a future addition?</h2>
          <p>Tell us what you’re looking for, and we’ll keep you in mind as animals become available.</p>
        </div>
        <InterestForm id="home-interest-list" />
      </section>
    </main>
  );
}
