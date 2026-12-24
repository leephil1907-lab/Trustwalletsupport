import Link from "next/link";
import {
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  CircleDollarSign,
  Clock3,
  Coins,
  ExternalLink,
  Image as ImageIcon,
  Layers3,
  LifeBuoy,
  ShieldCheck,
  Wallet,
  Zap,
} from "lucide-react";
import { PhoneMockup } from "@/components/phone-mockup";
import { SupportMenu } from "@/components/support-menu";
import { quickRoutes, supportTopics } from "@/lib/support-options";

const topicIcons = [Wallet, ArrowLeftRight, CircleDollarSign, Coins, Layers3, ImageIcon];
const featuredTopics = supportTopics.filter((topic) => topic.featured);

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
      <section className="trust-hero">
        <div className="trust-hero-watermark" aria-hidden="true">TRUST</div>
        <div className="container trust-hero-grid">
          <div className="trust-hero-copy">
            <span className="eyebrow eyebrow-on-blue">
              <span className="eyebrow-dot" /> Independent wallet help centre
            </span>
            <h1>Your wallet.<br /><em>Clear answers.</em></h1>
            <p className="trust-hero-description">
              Straightforward guidance for Trust Wallet and other self-custody wallets.
              Find a fix, understand what happened, or start a private support conversation.
            </p>
            <div className="trust-hero-actions">
              <Link href="/request" className="btn btn-light">
                Get support <ArrowUpRight size={17} />
              </Link>
              <Link href="/help" className="btn btn-ghost">
                Browse help center <ArrowRight size={16} />
              </Link>
            </div>
            <div className="hero-assurances">
              <span><ShieldCheck size={16} /> Never ask for secret keys</span>
              <span><Clock3 size={16} /> Clear next steps</span>
            </div>
          </div>

          <div className="trust-devices" role="img" aria-label="Dark and light wallet app previews">
            <PhoneMockup variant="dark" position="back" />
            <PhoneMockup variant="light" position="front" />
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

      <section id="topics" className="section" aria-labelledby="topics-title">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <span className="eyebrow">Browse by issue</span>
              <h2 id="topics-title" className="section-title mt-4">What do you need help with?</h2>
              <p className="muted mt-3 max-w-xl">
                Choose the issue closest to yours. Each path is designed to get you to useful
                troubleshooting steps quickly.
              </p>
            </div>
            <Link href="/help" className="text-link">Open the help center <ArrowUpRight size={16} /></Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
            {featuredTopics.map((topic, index) => {
              const Icon = topicIcons[index] ?? LifeBuoy;
              return (
                <Link
                  href={"/request?issue=" + encodeURIComponent(topic.value)}
                  key={topic.value}
                  className="topic-card block h-full"
                >
                  <div className="topic-icon"><Icon size={21} /></div>
                  <div className="topic-tag">{topic.tag}</div>
                  <h3>{topic.label}</h3>
                  <p>{topic.description}</p>
                  <div className="topic-card-link">Get guidance <ArrowRight size={14} /></div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="support-showcase" aria-labelledby="support-showcase-title">
        <div className="container support-showcase-grid">
          <div className="support-showcase-copy">
            <span className="eyebrow">Support team</span>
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
          <SupportMenu />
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
              <a
                href="https://support.trustwallet.com/en/support/home"
                target="_blank"
                rel="noreferrer"
                className="btn btn-light mt-7"
              >
                Official Trust Wallet support <ExternalLink size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
