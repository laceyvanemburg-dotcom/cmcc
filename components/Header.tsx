import Link from "next/link";

const links = [
  ["Home", "/"],
  ["Available Calves", "/available-calves"],
  ["Available Lambs", "/available-lambs"],
  ["Herd", "/herd"],
  ["Flock", "/flock"],
  ["About Us", "/about"],
];

export default function Header() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="Cow Mountain Cattle Co home">
        <span>Cow Mountain</span>
        <b>Cattle Co</b>
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
      </nav>
      <Link className="header-inquiry" href="mailto:cowmtncattleco@gmail.com?subject=CMCC%20Inquiry">Inquire</Link>
    </header>
  );
}
