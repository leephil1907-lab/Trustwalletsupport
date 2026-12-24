"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, Search, Wallet } from "lucide-react";
import { walletOptions, type WalletOption } from "@/lib/support-options";

const walletDetails: Record<WalletOption, { detail: string; chains: string; featured?: boolean }> = {
  "Trust Wallet": {
    detail: "Multi-chain wallet for mobile and browser",
    chains: "Bitcoin · Ethereum · Solana · BNB Chain · 100+ networks",
    featured: true,
  },
  MetaMask: {
    detail: "Ethereum and EVM-compatible wallet",
    chains: "Ethereum · Polygon · Arbitrum · Optimism",
  },
  "Coinbase Wallet": {
    detail: "Self-custody wallet for Web3 assets",
    chains: "Ethereum · Base · Solana",
  },
  Phantom: {
    detail: "Multi-chain wallet for Solana and beyond",
    chains: "Solana · Ethereum · Bitcoin",
  },
  Exodus: {
    detail: "Desktop and mobile self-custody wallet",
    chains: "Bitcoin · Ethereum · Solana · more",
  },
  Other: {
    detail: "Another self-custody wallet",
    chains: "Tell us which wallet and network you use",
  },
};

const wallets = walletOptions.map((name) => ({ name, ...walletDetails[name] }));

export default function Wallets() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();
    return wallets.filter((wallet) =>
      `${wallet.name} ${wallet.detail} ${wallet.chains}`.toLowerCase().includes(search),
    );
  }, [query]);

  return (
    <section className="section wallets-page">
      <div className="container">
        <div className="wallets-heading">
          <span className="eyebrow">Wallet directory</span>
          <h1 className="section-title mt-4">Choose your wallet.</h1>
          <p className="muted mt-3 max-w-xl">
            Find troubleshooting routes relevant to the wallet and network you use. Coverage expands as verified guidance is added.
          </p>
          <div className="search-shell mt-8 max-w-xl">
            <Search size={18} className="text-slate-400" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search wallets or networks…"
              aria-label="Search wallets"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mt-9">
          {filtered.map((wallet) => (
            <article className="topic-card" key={wallet.name}>
              <div className="flex justify-between items-start">
                <div className="topic-icon"><Wallet size={21} /></div>
                {wallet.featured && <span className="wallet-featured">Featured</span>}
              </div>
              <h2>{wallet.name}</h2>
              <p className="wallet-detail">{wallet.detail}</p>
              <p className="wallet-chains">{wallet.chains}</p>
              <Link href={"/request?wallet=" + encodeURIComponent(wallet.name)} className="text-link mt-6">
                Get help with {wallet.name} <ArrowUpRight size={15} />
              </Link>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="wallets-empty">
            <p>No wallets match that search.</p>
            <Link href="/request" className="text-link">Submit a general support request <ArrowUpRight size={15} /></Link>
          </div>
        )}

        <div className="notice wallets-notice">
          Wallet names and trademarks belong to their respective owners. Trust Wallet Support is an independent support resource and is not affiliated with these providers.
        </div>
      </div>
    </section>
  );
}
