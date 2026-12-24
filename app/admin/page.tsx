"use client";

import { useCallback, useEffect, useState } from "react";
import {
  FileText,
  LoaderCircle,
  LockKeyhole,
  LogOut,
  RefreshCw,
  Send,
} from "lucide-react";

type Message = {
  id: string;
  sender: string;
  body: string;
  createdAt: string;
  attachments: { id: string; filename: string; mimeType: string; size: number }[];
};

type Ticket = {
  reference: string;
  email: string;
  wallet: string;
  category: string;
  subject: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  messages: Message[];
};

const statuses = ["OPEN", "IN_PROGRESS", "WAITING_ON_CUSTOMER", "RESOLVED", "CLOSED"];

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [logged, setLogged] = useState(false);
  const [sessionChecked, setSessionChecked] = useState(false);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [selected, setSelected] = useState("");
  const [reply, setReply] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    const response = await fetch("/api/admin/tickets", { cache: "no-store" });
    const data = (await response.json()) as { tickets?: Ticket[]; error?: string };
    if (!response.ok) {
      if (response.status === 401) setLogged(false);
      throw new Error(data.error || "Could not load inbox.");
    }
    const nextTickets = data.tickets ?? [];
    setTickets(nextTickets);
    setSelected((current) =>
      nextTickets.some((ticket) => ticket.reference === current)
        ? current
        : nextTickets[0]?.reference ?? "",
    );
  }, []);

  useEffect(() => {
    let active = true;
    load()
      .then(() => { if (active) setLogged(true); })
      .catch(() => { if (active) setLogged(false); })
      .finally(() => { if (active) setSessionChecked(true); });
    return () => { active = false; };
  }, [load]);

  useEffect(() => {
    if (!logged) return;
    const timer = window.setInterval(() => {
      load().catch((caught) => {
        setError(caught instanceof Error ? caught.message : "Could not refresh inbox.");
      });
    }, 15000);
    return () => window.clearInterval(timer);
  }, [logged, load]);

  async function login(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(data.error || "Sign-in failed.");
      setLogged(true);
      setPassword("");
      await load();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Sign-in failed.");
    } finally {
      setBusy(false);
    }
  }

  async function send(event: React.FormEvent) {
    event.preventDefault();
    if (!reply.trim() || !selected) return;
    setBusy(true);
    setError("");
    try {
      const response = await fetch(`/api/admin/tickets/${encodeURIComponent(selected)}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ body: reply }),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(data.error || "Reply failed.");
      setReply("");
      await load();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Reply failed.");
    } finally {
      setBusy(false);
    }
  }

  async function updateStatus(value: string) {
    if (!selected) return;
    setError("");
    try {
      const response = await fetch("/api/admin/tickets", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reference: selected, status: value }),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(data.error || "Status update failed.");
      await load();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Status update failed.");
    }
  }

  async function logout() {
    await fetch("/api/admin/session", { method: "DELETE" });
    setLogged(false);
    setTickets([]);
    setSelected("");
    setError("");
  }

  async function download(id: string, name: string) {
    try {
      const response = await fetch(`/api/tickets/${encodeURIComponent(selected)}/attachments/${id}`);
      if (!response.ok) throw new Error("Download failed.");
      const url = URL.createObjectURL(await response.blob());
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = name;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 0);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Download failed.");
    }
  }

  const activeTicket = tickets.find((ticket) => ticket.reference === selected);

  return (
    <section className="section admin-page">
      <div className="container">
        <div className="admin-header">
          <div>
            <span className="eyebrow">Staff workspace</span>
            <h1 className="section-title mt-4">Support inbox.</h1>
            <p className="muted mt-2">Private customer conversations and ticket management.</p>
          </div>
          {logged && (
            <button type="button" onClick={logout} className="btn admin-signout">
              <LogOut size={15} /> Sign out
            </button>
          )}
        </div>

        {!sessionChecked ? (
          <div className="admin-loading"><LoaderCircle className="animate-spin" size={20} /> Checking staff session…</div>
        ) : !logged ? (
          <form onSubmit={login} className="admin-login">
            <div className="topic-icon"><LockKeyhole /></div>
            <h2>Staff sign-in</h2>
            <p>This area is restricted to authorized support staff.</p>
            <div className="field-group">
              <label htmlFor="staff-password">Staff password</label>
              <input
                id="staff-password"
                type="password"
                autoComplete="current-password"
                required
                className="form-field"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your staff password"
              />
            </div>
            <button className="btn btn-primary w-full mt-5" disabled={busy} type="submit">
              {busy ? <LoaderCircle className="animate-spin" size={17} /> : <LockKeyhole size={16} />}
              {busy ? "Signing in…" : "Sign in securely"}
            </button>
          </form>
        ) : (
          <div className="admin-grid">
            <aside className="admin-inbox" aria-label="Support tickets">
              <div className="admin-inbox-header">
                <strong>Inbox ({tickets.length})</strong>
                <button type="button" onClick={() => load().catch((caught) => setError(caught.message))} aria-label="Refresh inbox">
                  <RefreshCw size={15} />
                </button>
              </div>
              {tickets.length === 0 && <p className="admin-empty">No support requests yet.</p>}
              {tickets.map((ticket) => (
                <button
                  type="button"
                  key={ticket.reference}
                  aria-pressed={selected === ticket.reference}
                  onClick={() => setSelected(ticket.reference)}
                  className={`admin-ticket${selected === ticket.reference ? " selected" : ""}`}
                >
                  <span className="admin-ticket-reference">{ticket.reference}</span>
                  <strong>{ticket.subject}</strong>
                  <span className="admin-ticket-email">{ticket.email}</span>
                  <span className="admin-ticket-status">{ticket.status.replaceAll("_", " ")}</span>
                </button>
              ))}
            </aside>

            <div className="admin-conversation">
              {activeTicket ? (
                <>
                  <div className="admin-ticket-header">
                    <div>
                      <div className="admin-ticket-reference">{activeTicket.reference} · {activeTicket.wallet}</div>
                      <h2>{activeTicket.subject}</h2>
                      <p>{activeTicket.email} · {activeTicket.category}</p>
                    </div>
                    <select
                      aria-label="Ticket status"
                      className="form-field admin-status"
                      value={activeTicket.status}
                      onChange={(event) => void updateStatus(event.target.value)}
                    >
                      {statuses.map((status) => <option key={status}>{status}</option>)}
                    </select>
                  </div>

                  <div className="admin-messages">
                    {activeTicket.messages.map((message) => (
                      <article key={message.id} className={`admin-message ${message.sender === "STAFF" ? "staff" : "customer"}`}>
                        <div className="admin-message-sender">{message.sender === "STAFF" ? "You / Support" : "Customer"}</div>
                        <p>{message.body}</p>
                        {message.attachments?.map((attachment) => (
                          <button type="button" key={attachment.id} onClick={() => void download(attachment.id, attachment.filename)} className="admin-attachment">
                            <FileText size={14} /> {attachment.filename}
                          </button>
                        ))}
                        <time dateTime={message.createdAt}>{new Date(message.createdAt).toLocaleString()}</time>
                      </article>
                    ))}
                  </div>

                  <form onSubmit={send} className="admin-reply">
                    <label htmlFor="admin-reply">Write a reply</label>
                    <textarea
                      id="admin-reply"
                      className="form-field"
                      maxLength={8000}
                      value={reply}
                      onChange={(event) => setReply(event.target.value)}
                      placeholder="Write a reply to the customer…"
                    />
                    <div className="admin-reply-actions">
                      <button className="btn btn-primary" disabled={busy || !reply.trim()} type="submit">
                        {busy ? <LoaderCircle size={15} className="animate-spin" /> : <Send size={15} />}
                        Send reply
                      </button>
                    </div>
                  </form>
                </>
              ) : (
                <div className="admin-empty admin-empty-large">Select a support request from the inbox.</div>
              )}
            </div>
          </div>
        )}
        {error && <p role="alert" className="form-error admin-error">{error}</p>}
      </div>
    </section>
  );
}
