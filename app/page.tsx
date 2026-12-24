import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bug,
  CircleDollarSign,
  Clock3,
  Coins,
  ExternalLink,
  KeyRound,
  Layers3,
  LifeBuoy,
  MessageCircle,
  Rocket,
  Search,
  ShieldAlert,
  ShieldCheck,
  Wallet,
  Zap,
} from "lucide-react";
import { SupportMenu } from "@/components/support-menu";
import { quickRoutes } from "@/lib/support-options";

const helpUrl = "https://help.trustwallet.com/";
const statusUrl = "https://status.trustwallet.com/posts/dashboard";
const bugBountyUrl = "https://bugcrowd.com/binance";
const launchpoolUrl = "https://forms.gle/YaWZQKZ5hRpSudC46";

const trendingTopics = [
  {
    title: "Selling crypto with a bank transfer",
    description: "Review the official steps for selling crypto and using a bank transfer.",
    href: "https://support.trustwallet.com/en/articles/721533-how-to-sell-crypto",
    icon: CircleDollarSign,
  },
  {
    title: "Wallet compromised or scam",
    description: "Learn what to do if your wallet or recovery information may be compromised.",
    href: "https://support.trustwallet.com/en/articles/717191-what-to-do-if-your-wallet-is-compromised",
    icon: ShieldAlert,
  },
  {
    title: "Crypto sent to the wrong network",
    description: "Check the official guidance for assets sent using an incorrect network.",
    href: "https://support.trustwallet.com/en/articles/717157-recovering-crypto-assets-sent-to-trust-wallet-using-the-incorrect-network",
    icon: ArrowLeftRight,
  },
  {
    title: "Lost recovery phrase or private key",
    description: "Read the official recovery-phrase guidance and protect your remaining crypto.",
    href: "https://support.trustwallet.com/en/articles/717162-lost-recovery-phrase-or-private-key-how-to-protect-your-crypto",
    icon: KeyRound,
  },
  {
    title: "Selling crypto in-app fails",
    description: "Troubleshoot an unsuccessful in-app sale using Trust Wallet’s instructions.",
    href: "https://support.trustwallet.com/en/articles/717190-what-to-do-when-selling-crypto-in-app-fails",
    icon: LifeBuoy,
  },
  {
    title: "Finding missing funds",
    description: "Follow the official step-by-step guide to locate missing funds in Trust Wallet.",
    href: "https://support.trustwallet.com/en/articles/717173-how-to-locate-missing-funds-in-trust-wallet-a-step-by-step-guide",
    icon: Search,
  },
] as const;

const supportTopics = [
  {
    title: "Getting started with Trust Wallet",
    description: "Set up, restore, and manage your wallet safely.",
    href: "https://support.trustwallet.com/en/collections/1445320-getting-started-with-trust-wallet",
    issue: "Wallet access or recovery",
    icon: Wallet,
  },
  {
    title: "Buying & cashing out",
    description: "Find guidance on purchases, payments, and cash-outs.",
    href: "https://support.trustwallet.com/en/collections/1445351-bank",
    issue: "Buy, sell or cash out",
    icon: CircleDollarSign,
  },
  {
    title: "Generating rewards",
    description: "Learn about staking, rewards, and claiming.",
    href: "https://support.trustwallet.com/en/collections/1445346-generating-rewards",
    issue: "Staking or rewards",
    icon: Coins,
  },
  {
    title: "Connecting to DeFi & dApps",
    description: "Understand dApp connections and wallet permissions.",
    href: "https://support.trustwallet.com/en/collections/1445338-connecting-to-defi-and-dapps",
    issue: "NFT or dApp connection",
    icon: Layers3,
  },
  {
    title: "Security",
    description: "Protect your wallet and recognize suspicious activity.",
    href: "https://support.trustwallet.com/en/collections/1435102-security",
    issue: "Security concern",
    icon: ShieldCheck,
  },
  {
    title: "How-to guides",
    description: "Browse practical, step-by-step wallet instructions.",
    href: "https://support.trustwallet.com/en/collections/1445348-how-to-guides",
    issue: "Other",
    icon: BookOpen,
  },
] as const;

const supportSteps = [
  {
    number: "01",
    title: "Choose your issue",
    text: "Start with a guide or the category that best matches what you are experiencing.",
  },
  {
    number: "02",
    title: "Share the details",
    text: "Tell us what happened. Never include your recovery phrase, private key, or password.",
  },
  {
    number: "03",
    title: "Follow the conversation",
    text: "Save your private access details and return to track replies and next steps.",
  },
];

export default function Home() {
  return (
    <>
      <section className="trust-hero reference-hero" aria-labelledby="home-title">
        <div className="trust-hero-watermark" aria-hidden="true">TRUST</div>
        <div className="container trust-hero-grid">
          <div className="trust-hero-copy">
            <div className="hero-wordmark">
              <Image
                src="/images/trust-wallet-logo.png"
                alt="Trust Wallet"
                width={1600}
                height={433}
                className="hero-wordmark-image"
                priority
              />
            </div>
            <span className="eyebrow eyebrow-on-blue">
              <span className="eyebrow-dot" /> Independent support resource
            </span>
            <h1 id="home-title">How can we help <em>you</em></h1>
            <p className="trust-hero-description">
              Get help with Trust Wallet, browse support guides, and check the latest system status.
            </p>
            <a
              href={helpUrl}
              target="_blank"
              rel="noreferrer"
              className="reference-response-note"
            >
              <Clock3 size={17} />
              <span>Official help center</span>
              <strong>Receive a reply within 48 hours</strong>
            </a>
            <div className="trust-hero-actions">
              <Link href="/request" className="btn btn-light">
                Get Support <ArrowUpRight size={17} />
              </Link>
              <a href={helpUrl} target="_blank" rel="noreferrer" className="btn btn-ghost">
                Official help center <ExternalLink size={16} />
              </a>
            </div>
            <div className="hero-assurances">
              <span><ShieldCheck size={16} /> Never share your recovery phrase</span>
              <span><MessageCircle size={16} /> A clear route to support</span>
            </div>
          </div>

          <div className="reference-hero-artwork">
            <Image
              src="/images/trust-support-screens.webp"
              alt="Trust Wallet Help & Support screens"
              width={597}
              height={335}
              className="reference-hero-image"
              priority
            />
            <div className="reference-artwork-caption">
              <ShieldCheck size={16} /> Security-first guidance, wherever you are
            </div>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Support coverage">
        <div className="container trust-strip-inner">
          <span>Independent support resource</span>
          <span>Trust Wallet · MetaMask · Coinbase Wallet · Phantom · Exodus</span>
          <span>Self-custody safety comes first</span>
        </div>
      </section>

      <section id="trending" className="section reference-section trending-section" aria-labelledby="trending-title">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <span className="eyebrow">Popular right now</span>
              <h2 id="trending-title" className="section-title mt-4">Trending topics</h2>
              <p className="muted mt-3 max-w-xl">
                Start with common questions and read the official Trust Wallet guidance.
              </p>
            </div>
            <Link href="/request" className="text-link">
              Get support <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="reference-card-grid trending-grid">
            {trendingTopics.map((topic) => {
              const Icon = topic.icon;
              return (
                <a
                  href={topic.href}
                  target="_blank"
                  rel="noreferrer"
                  className="trending-card"
                  key={topic.href}
                >
                  <span className="trending-card-icon"><Icon size={21} /></span>
                  <h3>{topic.title}</h3>
                  <p>{topic.description}</p>
                  <span className="trending-card-link">
                    Read official guide <ExternalLink size={14} />
                  </span>
                </a>
              );
            })}
          </div>

          <div className="reference-flow-note">
            <MessageCircle size={18} />
            <span>Need personal help with one of these?</span>
            <div className="reference-flow-links">
              <Link href="/request">Start a request <ArrowRight size={14} /></Link>
              <Link href="/conversation">Continue a conversation <ArrowRight size={14} /></Link>
            </div>
          </div>
        </div>
      </section>

      <section id="topics" className="section section-soft reference-section" aria-labelledby="topics-title">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <span className="eyebrow">Browse the library</span>
              <h2 id="topics-title" className="section-title mt-4">Support topics</h2>
              <p className="muted mt-3 max-w-xl">
                Explore official collections, or choose a topic to start a focused request here.
              </p>
            </div>
            <a href={helpUrl} target="_blank" rel="noreferrer" className="text-link">
              Official help center <ExternalLink size={16} />
            </a>
          </div>

          <div className="reference-card-grid support-topic-grid">
            {supportTopics.map((topic) => {
              const Icon = topic.icon;
              return (
                <article className="topic-card reference-topic-card" key={topic.href}>
                  <div className="topic-icon"><Icon size={21} /></div>
                  <h3>{topic.title}</h3>
                  <p>{topic.description}</p>
                  <div className="topic-card-actions">
                    <a href={topic.href} target="_blank" rel="noreferrer">
                      Official guide <ExternalLink size={13} />
                    </a>
                    <Link href={"/request?issue=" + encodeURIComponent(topic.issue)}>
                      Get support <ArrowRight size={14} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="contact" className="section reference-section contact-section" aria-labelledby="contact-title">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <span className="eyebrow">External programs</span>
              <h2 id="contact-title" className="section-title mt-4">Contact us for</h2>
              <p className="muted mt-3 max-w-xl">
                Use the official destination for these programs. This independent site does not manage their submissions.
              </p>
            </div>
          </div>

          <div className="contact-grid">
            <a href={bugBountyUrl} target="_blank" rel="noreferrer" className="contact-card">
              <span className="contact-card-icon"><Bug size={23} /></span>
              <h3>Bug Bounty</h3>
              <p>Report vulnerabilities through the official program and review its current scope before submitting.</p>
              <span className="contact-card-link">Open Bugcrowd <ExternalLink size={14} /></span>
            </a>
            <a href={launchpoolUrl} target="_blank" rel="noreferrer" className="contact-card">
              <span className="contact-card-icon"><Rocket size={23} /></span>
              <h3>Launchpool Listing</h3>
              <p>Use the official listing form linked by Trust Wallet Support and review the eligibility details.</p>
              <span className="contact-card-link">Open listing form <ExternalLink size={14} /></span>
            </a>
          </div>

          <div className="reference-flow-note contact-flow-note">
            <MessageCircle size={18} />
            <span>Already have a request?</span>
            <div className="reference-flow-links">
              <Link href="/conversation">Continue a conversation <ArrowRight size={14} /></Link>
              <Link href="/track">Track a request <ArrowRight size={14} /></Link>
              <Link href="/support">Help &amp; Support <ArrowRight size={14} /></Link>
              <Link href="/wallets">Supported wallets <ArrowRight size={14} /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="how-it-works" aria-labelledby="how-it-works-title">
        <div className="container">
          <div className="how-it-works-heading">
            <span className="eyebrow">How it works</span>
            <h2 id="how-it-works-title" className="section-title mt-4">Support that starts with your issue.</h2>
            <p className="muted mt-3">A simple path from “I need help” to a clear next step.</p>
          </div>
          <div className="steps-grid">
            {supportSteps.map((step) => (
              <article className="step-card" key={step.number}>
                <span className="step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="support-showcase" aria-labelledby="support-showcase-title">
        <div className="container support-showcase-grid">
          <div className="support-showcase-copy">
            <span className="eyebrow">Trust Wallet Support</span>
            <h2 id="support-showcase-title" className="section-title mt-4">Everything you need, in one place.</h2>
            <p className="muted mt-4">
              Read practical guides, start a focused request, or return to an existing
              conversation. Your recovery phrase stays private at every step.
            </p>
            <ul className="support-benefits">
              <li><ShieldCheck size={17} /> Security-first guidance</li>
              <li><LifeBuoy size={17} /> A clear route to the right help</li>
              <li><Zap size={17} /> A focused request in minutes</li>
            </ul>
            <Link href="/support" className="btn btn-dark mt-7">
              Open Help &amp; Support <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="support-showcase-visual">
            <Image
              src="/images/trust-wallet-preview.webp"
              alt="Trust Wallet wallet app previews"
              width={512}
              height={288}
              className="support-showcase-image"
            />
            <SupportMenu />
          </div>
        </div>
      </section>

      <section className="status-section" aria-labelledby="status-title">
        <div className="container">
          <div className="status-banner">
            <div className="status-banner-copy">
              <span className="status-pulse" aria-hidden="true" />
              <div>
                <span className="eyebrow">Trust Wallet Status</span>
                <h2 id="status-title">Check system status.</h2>
                <p>View current Trust Wallet service status and incident updates on the official status page.</p>
              </div>
            </div>
            <a href={statusUrl} target="_blank" rel="noreferrer" className="btn btn-dark">
              View system status <ExternalLink size={15} />
            </a>
          </div>
        </div>
      </section>

      <section className="section-soft" aria-labelledby="quick-routes-title">
        <div className="container quick-routes-grid">
          <div>
            <span className="eyebrow">Quick routes</span>
            <h2 id="quick-routes-title" className="section-title mt-4">Start with the issue, not a long form.</h2>
            <p className="muted mt-4">
              Pick a common issue to open a focused support request. Share only information
              needed to understand the problem.
            </p>
            <Link href="/request" className="btn btn-dark mt-7">
              Open support request <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="quick-routes-card">
            <div className="quick-routes-title"><LifeBuoy size={17} /> Common support requests</div>
            {quickRoutes.map((route, index) => (
              <Link
                href={"/request?issue=" + encodeURIComponent(route.topic)}
                key={route.label}
                className="article-row"
              >
                <span className="flex items-center gap-3">
                  <span className="route-number">0{index + 1}</span>
                  {route.label}
                </span>
                <ArrowUpRight size={16} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="security-title">
        <div className="container">
          <div className="security-callout">
            <div className="security-callout-icon"><ShieldCheck size={28} /></div>
            <div>
              <span className="eyebrow eyebrow-on-dark">Your security matters</span>
              <h2 id="security-title">No legitimate support agent needs your recovery phrase.</h2>
              <p>
                Never share your Secret Recovery Phrase, private keys, passwords, or one-time
                codes. Do not approve a transaction just to verify your wallet. We will never
                ask you to connect your wallet to submit a support request.
              </p>
              <a href={helpUrl} target="_blank" rel="noreferrer" className="btn btn-light mt-7">
                Official Trust Wallet support <ExternalLink size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
