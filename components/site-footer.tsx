import Link from "next/link";
import { ExternalLink, ShieldCheck } from "lucide-react";
import { BrandMark } from "@/components/brand-logo";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="footer-brand-link">
              <BrandMark />
              <span>Trustwallet Support</span>
            </Link>
            <p>Practical guidance for people navigating self-custody wallets. Independent, privacy-conscious, and security-first.</p>
            <span className="footer-security"><ShieldCheck size={15} /> Your recovery phrase stays private</span>
          </div>

          <div>
            <h2>Support</h2>
            <div className="footer-links">
              <Link href="/support">Help &amp; Support</Link>
              <Link href="/help">Help Center</Link>
              <Link href="/wallets">Supported wallets</Link>
              <Link href="/request">Submit a request</Link>
            </div>
          </div>

          <div>
            <h2>Your requests</h2>
            <div className="footer-links">
              <Link href="/track">Track a request</Link>
              <Link href="/conversation">Your conversation</Link>
              <a href="https://support.trustwallet.com/en/support/home" target="_blank" rel="noreferrer">
                Official Trust Wallet help <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Trustwallet Support. Independent support resource.</span>
          <span>Not affiliated with Trust Wallet. Never share your recovery phrase or private keys.</span>
        </div>
      </div>
    </footer>
  );
}
