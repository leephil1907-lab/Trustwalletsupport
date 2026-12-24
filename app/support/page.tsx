import Link from "next/link";
import { ArrowLeft, ExternalLink, ShieldCheck } from "lucide-react";
import { SupportMenu } from "@/components/support-menu";

export default function SupportPage() {
  return (
    <section className="section support-page">
      <div className="container support-page-grid">
        <div className="support-page-copy">
          <Link href="/" className="back-link"><ArrowLeft size={16} /> Back</Link>
          <span className="eyebrow mt-7">Help &amp; Support</span>
          <h1 className="section-title mt-4">A clear path to the right help.</h1>
          <p className="muted mt-4">
            Browse troubleshooting guides, submit a focused request, or pick up an existing
            support conversation.
          </p>
          <div className="support-page-note">
            <ShieldCheck size={19} />
            <p>Never share your recovery phrase, private key, password, or one-time code with anyone claiming to provide support.</p>
          </div>
          <a
            href="https://support.trustwallet.com/en/support/home"
            target="_blank"
            rel="noreferrer"
            className="text-link mt-6"
          >
            Official Trust Wallet help centre <ExternalLink size={15} />
          </a>
        </div>
        <SupportMenu />
        <p className="support-page-disclaimer">
          Trustwallet Support is an independent support resource and is not affiliated with Trust Wallet.
        </p>
      </div>
    </section>
  );
}
