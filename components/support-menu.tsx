import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";

/** The dark Help & Support menu shown in the uploaded reference. */
export function SupportMenu() {
  return (
    <div className="support-menu-card">
      <div className="support-menu-topbar">
        <Link href="/" className="support-menu-back" aria-label="Back to home"><ArrowLeft size={17} /></Link>
        <strong>Help &amp; Support</strong>
        <span className="support-menu-more">•••</span>
      </div>

      <div className="support-menu-content">
        <Link href="/help" className="support-menu-row">
          <span className="support-menu-row-label"><BookOpen size={18} /> Help Center</span>
          <ArrowUpRight size={17} />
        </Link>
        <Link href="/request" className="support-menu-row">
          <span className="support-menu-row-label"><MessageCircle size={18} /> Support</span>
          <ArrowUpRight size={17} />
        </Link>

        <div className="verification-card">
          <div className="verification-card-title"><BadgeCheck size={19} /> Customer Service Verification Code</div>
          <p>A private code issued when you open a request. It identifies your conversation; it does not verify wallet ownership.</p>
          <div className="verification-code" aria-label="Verification code placeholder">••••••</div>
          <Link href="/track" className="verification-card-link">Find your support request <ArrowUpRight size={14} /></Link>
        </div>

        <Link href="/conversation" className="support-menu-conversation">
          <span><ShieldCheck size={17} /> Continue a conversation</span>
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </div>
  );
}
