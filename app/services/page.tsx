import Services from '../components/Services';
import Footer from '../components/Footer';
import Link from 'next/link';

export default function ServicesPage() {
  return (
    <div className="site">
      {/* Header */}
      <header className="site-header">
        <nav className="site-nav">
          <Link href="/" className="brand">
            <span>Uptrender</span>
            <svg className="icon-brand" viewBox="0 0 24 24" fill="none" width="24" height="24" aria-hidden>
              <path d="M2 12L8 6L14 12L20 6L22 8L14 16L8 10L4 14L2 12Z" fill="var(--emerald-500)" />
            </svg>
          </Link>

          <div className="nav-center">
            <div className="nav-links">
              <Link href="/" className="nav-link">Home</Link>
              <Link href="/about" className="nav-link">About</Link>
              <Link href="/services" className="nav-link">Services</Link>
              <Link href="/pricing" className="nav-link">Pricing</Link>
              <Link href="/contact" className="nav-link">Contact Us</Link>
            </div>
          </div>

          <div className="nav-actions">
            <button className="btn btn-ghost" aria-label="language"><span>🇬🇧</span></button>
            <button className="btn btn-ghost">Sign in</button>
            <button className="btn btn-primary">Try for free</button>
          </div>
        </nav>
      </header>

      {/* Services Content */}
      <Services />

      {/* Footer */}
      <Footer />
    </div>
  );
}
