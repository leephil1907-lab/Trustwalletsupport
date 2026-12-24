"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, ChevronRight, Search, ShieldCheck } from "lucide-react";

const articles = [
  {
    title: "A transaction is pending",
    category: "Transactions",
    text: "Check the transaction on the correct network explorer. Pending transactions generally need network confirmation. Do not send the same amount again until you understand the first transaction's status.",
    tags: "pending stuck transfer hash blockchain",
  },
  {
    title: "A token or balance is missing",
    category: "Assets",
    text: "Confirm the selected network, token contract and receiving address. Refresh the wallet view and check the public address on the network explorer. A token may need to be added as a custom token.",
    tags: "missing balance token not showing usdt",
  },
  {
    title: "Restore a wallet on a new device",
    category: "Wallet access",
    text: "Use only the official wallet app from its verified publisher. Restore through the app's own recovery flow. Never enter your recovery phrase into a website, support form, chat or search result.",
    tags: "restore recovery phrase new phone backup",
  },
  {
    title: "A swap failed or is taking too long",
    category: "Swaps",
    text: "Check the transaction status on the relevant network explorer and review the network fee and token approval state. Avoid repeating the swap until you know whether the original transaction succeeded.",
    tags: "swap failed exchange slippage gas",
  },
  {
    title: "A crypto purchase is pending",
    category: "Payments",
    text: "Check the payment provider's receipt and in-app order status. Card purchases may be processed by third-party providers. Do not pay a second time based only on an unsolicited message.",
    tags: "buy card payment pending cash out",
  },
  {
    title: "Understand network fees",
    category: "Transactions",
    text: "Network fees are paid to the blockchain network, not to a support agent. Fees vary with network demand and are different from any third-party service fee.",
    tags: "gas fee network cost",
  },
  {
    title: "Staking or rewards are not visible",
    category: "Earn",
    text: "Review the asset's staking details, validator status, unbonding period and reward schedule in the wallet. Some networks require an unbonding period before assets become transferable.",
    tags: "staking reward validator unstake",
  },
  {
    title: "Secure a wallet after a suspicious message",
    category: "Security",
    text: "Do not click the link or share any recovery phrase, private key, password or one-time code. If you approved a suspicious transaction, review the public transaction on the correct explorer and follow the wallet provider's official security guidance.",
    tags: "scam phishing security compromised fake support",
  },
  {
    title: "A dApp will not connect",
    category: "Web3",
    text: "Check the network selected in the wallet, disconnect sessions you do not recognize, update the app and revisit the dApp using its verified domain. Never sign an unfamiliar message to receive support.",
    tags: "dapp connect browser web3 signature",
  },
];

const categories = ["All", ...Array.from(new Set(articles.map((article) => article.category)))];

export default function HelpPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [active, setActive] = useState(articles[0].title);

  const matches = useMemo(() => {
    const search = query.trim().toLowerCase();
    return articles.filter((article) => {
      const inCategory = category === "All" || article.category === category;
      const inSearch = `${article.title} ${article.category} ${article.text} ${article.tags}`.toLowerCase().includes(search);
      return inCategory && inSearch;
    });
  }, [category, query]);

  const selected = matches.find((article) => article.title === active) ?? matches[0];

  function updateFilters(nextQuery = query, nextCategory = category) {
    setQuery(nextQuery);
    setCategory(nextCategory);
    setActive("");
  }

  return (
    <section className="section help-page">
      <div className="container">
        <div className="help-heading">
          <span className="eyebrow">Knowledge base</span>
          <h1 className="section-title mt-4">Find a clear next step.</h1>
          <p className="muted mt-3">Search practical troubleshooting notes for common self-custody wallet issues.</p>
          <div className="search-shell mt-7">
            <Search size={18} className="text-slate-400" />
            <input
              value={query}
              onChange={(event) => updateFilters(event.target.value, category)}
              placeholder="Search pending transfers, missing tokens, swaps…"
              aria-label="Search support articles"
            />
          </div>
          <div className="help-filters" aria-label="Filter articles by category">
            {categories.map((item) => (
              <button
                type="button"
                key={item}
                aria-pressed={category === item}
                className={`help-filter${category === item ? " active" : ""}`}
                onClick={() => updateFilters(query, item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="help-layout">
          <div className="help-article-list">
            <div className="help-list-label">{matches.length} help {matches.length === 1 ? "article" : "articles"}</div>
            {matches.map((article) => (
              <button
                type="button"
                key={article.title}
                aria-pressed={selected?.title === article.title}
                onClick={() => setActive(article.title)}
                className={`help-article-button${selected?.title === article.title ? " active" : ""}`}
              >
                <span>{article.title}</span><ChevronRight size={15} />
              </button>
            ))}
            {matches.length === 0 && <p className="help-empty-list">No matching guidance. Try another search or category.</p>}
          </div>

          {selected ? (
            <article className="help-article">
              <span className="eyebrow">{selected.category}</span>
              <h2>{selected.title}</h2>
              <p>{selected.text}</p>
              <div className="notice help-notice"><ShieldCheck size={17} /><span>Never share your recovery phrase, private key, password, or one-time code with anyone claiming to provide support.</span></div>
              <Link href="/request" className="btn btn-primary mt-7">Still need help? Submit a request <ArrowUpRight size={15} /></Link>
            </article>
          ) : (
            <div className="help-article help-empty-article">
              <h2>No article found</h2>
              <p>Try another search or submit a request and describe your issue.</p>
              <Link href="/request" className="btn btn-primary mt-6">Submit a request <ArrowUpRight size={15} /></Link>
            </div>
          )}
        </div>

        <p className="help-official">For Trust Wallet-specific official instructions, visit <a href="https://support.trustwallet.com/en/support/home" target="_blank" rel="noreferrer">support.trustwallet.com</a>.</p>
      </div>
    </section>
  );
}
