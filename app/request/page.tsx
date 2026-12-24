"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  LifeBuoy,
  LoaderCircle,
  LockKeyhole,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import {
  normalizeSupportTopic,
  normalizeWallet,
  supportTopics,
  walletOptions,
  type WalletOption,
} from "@/lib/support-options";
import { useSupportSession } from "@/components/support-session-provider";

type TicketResult = {
  reference: string;
  accessToken: string;
  supportCode: string;
};

function Form() {
  const params = useSearchParams();
  const { setCredentials } = useSupportSession();
  const reduceMotion = useReducedMotion();
  const walletParam = params.get("wallet");
  const issueParam = params.get("issue");
  const [step, setStep] = useState(1);
  const [wallet, setWallet] = useState<WalletOption>(() => normalizeWallet(walletParam));
  const [topic, setTopic] = useState(() => normalizeSupportTopic(issueParam));
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [transactionHash, setTransactionHash] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [result, setResult] = useState<TicketResult | null>(null);

  useEffect(() => {
    setWallet(normalizeWallet(walletParam));
    setTopic(normalizeSupportTopic(issueParam));
  }, [walletParam, issueParam]);

  async function send() {
    if (!topic) {
      setError("Choose an issue type before continuing.");
      setStep(1);
      return;
    }

    const cleanEmail = email.trim();
    const cleanSubject = subject.trim();
    const cleanDescription = description.trim();
    if (!cleanEmail) {
      setError("Enter your email address.");
      return;
    }
    if (cleanSubject.length < 5 || cleanDescription.length < 20) {
      setError("Add a short summary and a description of at least 20 characters.");
      return;
    }

    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          wallet,
          category: topic,
          email: cleanEmail,
          subject: cleanSubject,
          description: cleanDescription,
          transactionHash: transactionHash.trim() || undefined,
        }),
      });
      const data = (await response.json()) as TicketResult & { error?: string };
      if (!response.ok) throw new Error(data.error || "Unable to submit request.");
      setCredentials({ reference: data.reference, token: data.accessToken });
      setResult(data);
      setCopied(false);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Request failed. Try again.");
    } finally {
      setBusy(false);
    }
  }

  async function copyDetails() {
    if (!result) return;
    setError("");
    const details = [
      `Reference: ${result.reference}`,
      `Customer service code: ${result.supportCode}`,
      `Access token: ${result.accessToken}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(details);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setError("Copy is unavailable in this browser. Select the details above to save them.");
    }
  }

  if (result) {
    return (
      <div className="request-success">
        <div className="success-icon"><CheckCircle2 size={28} /></div>
        <span className="eyebrow">Request received</span>
        <h1>Your support request is ready.</h1>
        <p>Save these details securely. Your private access token and customer service code are shown only once.</p>

        <div className="success-details">
          <div className="success-detail">
            <span>Reference</span>
            <strong>{result.reference}</strong>
          </div>
          <div className="success-detail">
            <span>Customer Service Verification Code</span>
            <strong className="success-code">{result.supportCode}</strong>
            <small>Identifies this conversation; it does not verify wallet ownership.</small>
          </div>
          <div className="success-detail">
            <span>Private access token</span>
            <strong className="success-token">{result.accessToken}</strong>
          </div>
        </div>

        <button type="button" className="btn btn-dark success-copy" onClick={copyDetails}>
          {copied ? <Check size={16} /> : <Copy size={16} />}
          {copied ? "Copied to clipboard" : "Copy tracking details"}
        </button>
        {error && <p role="alert" className="form-error">{error}</p>}
        <Link href="/conversation" className="btn btn-primary w-full mt-5">
          Open your support conversation <ArrowRight size={16} />
        </Link>
        <p className="success-note">Your details will carry into the conversation. If you reload before opening it, use the reference and private token above. Keep the token private.</p>
      </div>
    );
  }

  return (
    <div className="request-layout">
      <div className="request-main">
        <div className="request-progress">
          <span>Support request</span>
          <span>Step {step} of 2</span>
        </div>
        <div className="request-progress-track" aria-hidden="true">
          <motion.div
            animate={{ width: step === 1 ? "50%" : "100%" }}
            transition={{ duration: reduceMotion ? 0 : 0.3 }}
          />
        </div>

        <div className="request-card">
          {step === 1 ? (
            <motion.div
              key="issue"
              initial={reduceMotion ? false : { opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.2 }}
            >
              <span className="eyebrow">Let’s get started</span>
              <h1>What do you need help with?</h1>
              <p>Choose your wallet and issue to route the request.</p>

              <div className="field-group">
                <label htmlFor="support-wallet">Wallet</label>
                <select
                  id="support-wallet"
                  className="form-field"
                  value={wallet}
                  onChange={(event) => setWallet(event.target.value as WalletOption)}
                >
                  {walletOptions.map((option) => <option key={option}>{option}</option>)}
                </select>
              </div>

              <fieldset className="issue-fieldset">
                <legend>Issue type</legend>
                <div className="issue-options">
                  {supportTopics.map((option) => (
                    <button
                      type="button"
                      key={option.value}
                      aria-pressed={topic === option.value}
                      onClick={() => setTopic(option.value)}
                      className={topic === option.value ? "selected" : ""}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </fieldset>

              <button
                type="button"
                disabled={!topic}
                onClick={() => { setError(""); setStep(2); }}
                className="btn btn-primary w-full mt-7"
              >
                Continue <ArrowRight size={16} />
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="details"
              initial={reduceMotion ? false : { opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.2 }}
            >
              <button type="button" onClick={() => setStep(1)} className="back-button">
                <ArrowLeft size={14} /> Back
              </button>
              <span className="eyebrow">Tell us what happened</span>
              <h1>A few details will help.</h1>
              <p>Include the network and approximate time if they are relevant.</p>

              <form onSubmit={(event) => { event.preventDefault(); void send(); }} className="request-form">
                <div className="field-group">
                  <label htmlFor="support-email">Email address</label>
                  <input
                    id="support-email"
                    className="form-field"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={254}
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="support-subject">Short summary</label>
                  <input
                    id="support-subject"
                    className="form-field"
                    required
                    minLength={5}
                    maxLength={120}
                    value={subject}
                    onChange={(event) => setSubject(event.target.value)}
                    placeholder="e.g. USDT transfer is still pending"
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="support-description">Describe the issue</label>
                  <textarea
                    id="support-description"
                    className="form-field"
                    required
                    minLength={20}
                    maxLength={5000}
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    placeholder="What were you trying to do? What happened?"
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="support-transaction">Transaction hash <span>(optional)</span></label>
                  <input
                    id="support-transaction"
                    className="form-field font-mono"
                    maxLength={180}
                    value={transactionHash}
                    onChange={(event) => setTransactionHash(event.target.value)}
                    placeholder="Public transaction ID only"
                  />
                </div>

                <div className="notice security-notice">
                  <ShieldAlert size={18} />
                  <span>Never enter your recovery phrase, private key, password, or one-time code. Do not connect or sign with your wallet for support.</span>
                </div>
                {error && <p role="alert" className="form-error">{error}</p>}
                <button disabled={busy} className="btn btn-primary w-full" type="submit">
                  {busy ? <><LoaderCircle size={16} className="animate-spin" /> Sending</> : "Submit support request"}
                </button>
              </form>
            </motion.div>
          )}
        </div>
        <p className="request-disclaimer">Independent support resource. For official Trust Wallet assistance, use the <a href="https://help.trustwallet.com/" target="_blank" rel="noreferrer">official help centre</a>.</p>
      </div>

      <aside className="request-aside" aria-label="Support safety information">
        <div className="request-aside-card aside-security">
          <div className="aside-icon"><ShieldCheck size={20} /></div>
          <h2>Keep your wallet safe</h2>
          <p>Support never needs your recovery phrase, private key, password, or one-time code.</p>
          <span><LockKeyhole size={14} /> Your details stay private</span>
        </div>
        <div className="request-aside-card">
          <div className="aside-icon"><LifeBuoy size={20} /></div>
          <h2>What happens next</h2>
          <ol className="aside-steps">
            <li><span>1</span>Your request is saved with a private reference.</li>
            <li><span>2</span>Save the access token shown on the next screen.</li>
            <li><span>3</span>Return to your conversation to follow replies.</li>
          </ol>
        </div>
      </aside>
    </div>
  );
}

export default function RequestPage() {
  return (
    <section className="section request-page">
      <div className="container">
        <Suspense fallback={<div className="request-loading">Loading support form…</div>}>
          <Form />
        </Suspense>
      </div>
    </section>
  );
}
