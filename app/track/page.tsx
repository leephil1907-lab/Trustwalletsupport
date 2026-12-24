"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  LoaderCircle,
  LockKeyhole,
  Search,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { useSupportSession } from "@/components/support-session-provider";

type TicketDetails = {
  reference: string;
  subject: string;
  wallet: string;
  status: string;
  createdAt: string;
};

export default function TrackPage() {
  const { setCredentials } = useSupportSession();
  const [reference, setReference] = useState("");
  const [token, setToken] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState<TicketDetails | null>(null);

  async function lookup(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setData(null);
    try {
      const response = await fetch(`/api/tickets/${encodeURIComponent(reference.trim())}`, {
        headers: { Authorization: `Bearer ${token.trim()}` },
        cache: "no-store",
      });
      const result = (await response.json()) as TicketDetails & { error?: string };
      if (!response.ok) throw new Error(result.error || "Could not retrieve ticket.");
      setCredentials({ reference: result.reference, token: token.trim() });
      setData(result);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Request failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="section request-page access-page">
      <div className="container">
        <div className="request-layout">
          <div className="request-main">
            <div className="request-card access-card">
              <span className="eyebrow">Ticket tracking</span>
              <h1>Check your request.</h1>
              <p>Enter the reference and private access token shown when you submitted your request.</p>

              <form onSubmit={lookup} className="request-form">
                <div className="field-group">
                  <label htmlFor="track-reference">Support reference</label>
                  <input
                    id="track-reference"
                    required
                    className="form-field font-mono"
                    value={reference}
                    onChange={(event) => setReference(event.target.value)}
                    placeholder="TWS-XXXXXXXXXX"
                    autoComplete="off"
                    spellCheck={false}
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="track-token">Private access token</label>
                  <input
                    id="track-token"
                    required
                    className="form-field font-mono"
                    value={token}
                    onChange={(event) => setToken(event.target.value)}
                    placeholder="Paste your private token"
                    autoComplete="off"
                    spellCheck={false}
                  />
                </div>
                <div className="notice security-notice">
                  <ShieldAlert size={18} />
                  <span>Your access token works like a password. Do not share it with anyone you do not trust.</span>
                </div>
                {error && <p role="alert" className="form-error">{error}</p>}
                <button disabled={busy} className="btn btn-primary w-full mt-5" type="submit">
                  {busy ? <><LoaderCircle size={16} className="animate-spin" /> Checking</> : <><Search size={16} /> Check status</>}
                </button>
              </form>
            </div>

            {data && (
              <div className="ticket-result" aria-live="polite">
                <div className="ticket-result-heading">
                  <div className="topic-icon"><ShieldCheck size={20} /></div>
                  <div>
                    <span className="eyebrow">Private ticket details</span>
                    <h2>{data.subject}</h2>
                  </div>
                </div>
                <div className="ticket-result-meta">
                  <span>{data.reference} · {data.wallet}</span>
                  <span className="ticket-status">{data.status.replaceAll("_", " ")}</span>
                </div>
                <p>Submitted: {new Date(data.createdAt).toLocaleString()}</p>
                <Link href="/conversation" className="btn btn-primary mt-5">
                  Continue conversation <ArrowUpRight size={15} />
                </Link>
                <small>Your details will carry into the conversation. If you reload first, enter the same reference and private token there.</small>
              </div>
            )}
          </div>

          <aside className="request-aside" aria-label="Ticket access information">
            <div className="request-aside-card aside-security">
              <div className="aside-icon"><LockKeyhole size={20} /></div>
              <h2>Keep access private</h2>
              <p>Your reference and token are the keys to this conversation. Never send them in a public chat or email.</p>
            </div>
            <div className="request-aside-card">
              <div className="aside-icon"><ShieldCheck size={20} /></div>
              <h2>What you can do here</h2>
              <ol className="aside-steps">
                <li><span>1</span>Check the current status of your request.</li>
                <li><span>2</span>Review the wallet and reference details.</li>
                <li><span>3</span>Continue the conversation when you are ready.</li>
              </ol>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
