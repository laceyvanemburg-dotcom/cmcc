import Link from "next/link";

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
          <Link href="/purchasing">Purchasing</Link>
          <Link href="/faq">FAQ</Link>
        </div>
        <div>
          <p className="footer-label">Contact</p>
          <p>Mountain View, Arkansas 72560</p>
          <a href="sms:+18702143865">Text us: (870) 214-3865</a>
          <a href="tel:+18702143865">Or call the farm</a>
          <a href="mailto:cowmtncattleco@gmail.com">cowmtncattleco@gmail.com</a>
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
