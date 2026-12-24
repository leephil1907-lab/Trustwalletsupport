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
              <span>Trust Wallet Support</span>
            </Link>
            <p>Get help with Trust Wallet, browse support guides, and check the latest system status.</p>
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
            <h2>Resources</h2>
            <div className="footer-links">
              <Link href="/track">Track a request</Link>
              <Link href="/conversation">Your conversation</Link>
              <a href="https://help.trustwallet.com/" target="_blank" rel="noreferrer">
                Official Trust Wallet help <ExternalLink size={12} />
              </a>
              <a href="https://status.trustwallet.com/posts/dashboard" target="_blank" rel="noreferrer">
                Trust Wallet system status <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Trust Wallet Support. Independent support resource.</span>
          <span>Not affiliated with Trust Wallet. Never share your recovery phrase or private keys.</span>
        </div>
      </div>
    </footer>
  );
}
