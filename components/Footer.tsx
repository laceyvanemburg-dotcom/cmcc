import Link from "next/link";
import { InterestListTrigger } from "@/components/InterestForm";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div>
          <p className="footer-brand">Cow Mountain Cattle Co</p>
          <p className="footer-tagline">Small in stature.<br />Extraordinary by nature.</p>
        </div>
        <div>
          <p className="footer-label">Explore</p>
          <Link href="/available-calves">Available Calves</Link>
          <Link href="/available-lambs">Available Lambs</Link>
          <Link href="/herd">Meet the Herd</Link>
          <Link href="/flock">Meet the Flock</Link>
          <Link href="/about">About Us</Link>
          <Link href="/purchasing">Purchasing</Link>
          <InterestListTrigger className="footer-interest-link">Interest List</InterestListTrigger>
          <Link href="/faq">FAQ</Link>
        </div>
        <div className="footer-contact">
          <p className="footer-label">Let’s Connect</p>
          <p>Mountain View, Arkansas 72560</p>
          <p className="footer-contact-intro">Interested in one of our animals? We’d love to hear from you.</p>
          <p><a className="footer-contact-action" href="tel:+18702143865">(870) 214-3865</a> · <a className="footer-contact-action" href="tel:+18702143865">Call</a> · <a className="footer-contact-action" href="sms:+18702143865">Text</a></p>
          <p>Email: <a className="footer-contact-action" href="mailto:cowmtncattleco@gmail.com">cowmtncattleco@gmail.com</a></p>
        </div>
        <div>
          <p className="footer-label">Follow</p>
          <a href="http://instagram.com/cowmtncattle" target="_blank" rel="noreferrer">Instagram</a>
          <a href="http://facebook.com/372423999298703" target="_blank" rel="noreferrer">Facebook</a>
          <a href="http://tiktok.com/@cowmtncattle" target="_blank" rel="noreferrer">TikTok</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Cow Mountain Cattle Co</span>
        <span>Rooted in the Ozarks</span>
      </div>
    </footer>
  );
}
