import {
  ArrowDownLeft,
  ArrowUpRight,
  ChevronRight,
  MoreHorizontal,
  Search,
  ShieldCheck,
  Wallet,
} from "lucide-react";

const assets = [
  { symbol: "BTC", name: "Bitcoin", amount: "0.01", color: "btc" },
  { symbol: "ETH", name: "Ethereum", amount: "0.23", color: "eth" },
  { symbol: "BNB", name: "BNB", amount: "2.38", color: "bnb" },
  { symbol: "USDT", name: "Tether", amount: "20.60", color: "usdt" },
];

type PhoneMockupProps = {
  variant?: "dark" | "light";
  position?: "back" | "front";
};

/**
 * A lightweight phone illustration used as a visual reference
 * for the support experience. It is intentionally aria-hidden: the useful
 * actions and content are available as real links and controls nearby.
 */
export function PhoneMockup({ variant = "light", position = "front" }: PhoneMockupProps) {
  return (
    <div className={`phone-mockup phone-${variant} phone-${position}`} aria-hidden="true">
      <div className="phone-frame">
        <div className="phone-notch" />
        <div className="phone-screen">
          <div className="phone-status-bar">
            <span>9:41</span>
            <span className="phone-status-icons">● ◔ ▰</span>
          </div>

          <div className="phone-app-header">
            <span className="phone-avatar"><Wallet size={13} /></span>
            <span>Wallets</span>
            <MoreHorizontal size={16} />
          </div>

          <div className="phone-search"><Search size={12} /> Search</div>

          <div className="phone-balance-label">Total balance</div>
          <div className="phone-balance">$1,228.20</div>
          <div className="phone-balance-change">↗ 2.4% this week</div>

          <div className="phone-actions">
            <span><ArrowUpRight size={14} /><small>Send</small></span>
            <span><ArrowDownLeft size={14} /><small>Receive</small></span>
            <span><span className="phone-action-symbol">⇄</span><small>Buy</small></span>
            <span><span className="phone-action-symbol">⌁</span><small>More</small></span>
          </div>

          <div className="phone-section-heading">
            <span>Assets</span><ChevronRight size={12} />
          </div>

          <div className="phone-assets">
            {assets.map((asset) => (
              <div className="phone-asset" key={asset.symbol}>
                <span className={`phone-coin phone-coin-${asset.color}`}>{asset.symbol.slice(0, 1)}</span>
                <span className="phone-asset-name"><b>{asset.symbol}</b><small>{asset.name}</small></span>
                <span className="phone-asset-amount">{asset.amount}<small>USD</small></span>
              </div>
            ))}
          </div>

          <div className="phone-security-note"><ShieldCheck size={11} /> Self-custody, secured by you</div>
          <div className="phone-tab-bar">
            <span className="active"><Wallet size={13} /><small>Home</small></span>
            <span><ArrowDownLeft size={13} /><small>Activity</small></span>
            <span><ShieldCheck size={13} /><small>Security</small></span>
          </div>
        </div>
      </div>
    </div>
  );
}
