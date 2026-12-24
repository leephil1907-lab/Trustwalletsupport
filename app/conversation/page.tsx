"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  FileText,
  LoaderCircle,
  LockKeyhole,
  MessageCircle,
  Paperclip,
  Send,
  ShieldAlert,
  ShieldCheck,
  X,
} from "lucide-react";
import { useSupportSession } from "@/components/support-session-provider";

type Attachment = {
  id: string;
  filename: string;
  mimeType: string;
  size: number;
};

type Message = {
  id: string;
  sender: string;
  body: string;
  createdAt: string;
  attachments?: Attachment[];
};

type TicketDetails = {
  subject: string;
  error?: string;
};

function formatFileSize(size: number) {
  if (size >= 1024 * 1024) return `${(size / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(size / 1024))} KB`;
}

export default function ConversationPage() {
  const { credentials, setCredentials } = useSupportSession();
  const autoOpenedRef = useRef("");
  const [reference, setReference] = useState("");
  const [token, setToken] = useState("");
  const [active, setActive] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [body, setBody] = useState("");
  const [files, setFiles] = useState<FileList | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [subject, setSubject] = useState("");

  const load = useCallback(async () => {
    if (!active || !reference || !token) return;
    try {
      const response = await fetch(`/api/tickets/${encodeURIComponent(reference)}/messages`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      });
      const data = (await response.json()) as { messages?: Message[]; error?: string };
      if (!response.ok) throw new Error(data.error || "Unable to load conversation.");
      setMessages(data.messages ?? []);
      setError("");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to load messages.");
    }
  }, [active, reference, token]);

  useEffect(() => {
    if (!active) return;
    void load();
    const timer = window.setInterval(() => void load(), 12000);
    return () => window.clearInterval(timer);
  }, [active, load]);

  const openConversation = useCallback(async (cleanReference: string, cleanToken: string) => {
    const response = await fetch(`/api/tickets/${encodeURIComponent(cleanReference)}`, {
      headers: { Authorization: `Bearer ${cleanToken}` },
      cache: "no-store",
    });
    const data = (await response.json()) as TicketDetails & { error?: string };
    if (!response.ok) throw new Error(data.error || "Check your reference and access token.");
    autoOpenedRef.current = `${cleanReference}:${cleanToken}`;
    setSubject(data.subject);
    setReference(cleanReference);
    setToken(cleanToken);
    setMessages([]);
    setActive(true);
    setCredentials({ reference: cleanReference, token: cleanToken });
  }, [setCredentials]);

  useEffect(() => {
    if (!credentials || active) return;
    const key = `${credentials.reference}:${credentials.token}`;
    if (autoOpenedRef.current === key) return;
    autoOpenedRef.current = key;
    setReference(credentials.reference);
    setToken(credentials.token);
    setBusy(true);
    setError("");
    void openConversation(credentials.reference, credentials.token)
      .catch((caught) => {
        setError(caught instanceof Error ? caught.message : "Could not open conversation.");
      })
      .finally(() => setBusy(false));
  }, [active, credentials, openConversation]);

  async function open(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await openConversation(reference.trim(), token.trim());
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not open conversation.");
    } finally {
      setBusy(false);
    }
  }

  async function send(event: React.FormEvent) {
    event.preventDefault();
    if (!body.trim() && !files?.length) return;
    setBusy(true);
    setError("");
    try {
      const form = new FormData();
      form.set("body", body);
      if (files) Array.from(files).forEach((file) => form.append("files", file));
      const response = await fetch(`/api/tickets/${encodeURIComponent(reference)}/messages`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: form,
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(data.error || "Message failed.");
      setBody("");
      setFiles(null);
      const input = document.getElementById("conversation-files") as HTMLInputElement | null;
      if (input) input.value = "";
      await load();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Message failed.");
    } finally {
      setBusy(false);
    }
  }

  async function download(id: string, name: string) {
    try {
      const response = await fetch(`/api/tickets/${encodeURIComponent(reference)}/attachments/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error("Download unavailable.");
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

  const selectedFiles = files ? Array.from(files) : [];

  return (
    <section className="section request-page conversation-page">
      <div className="container">
        <div className="request-layout">
          <div className="request-main">
            {!active ? (
              <div className="request-card access-card">
                <span className="eyebrow">Private support conversation</span>
                <h1>Talk to support.</h1>
                <p>Send messages, screenshots, and documents. Your conversation is private to this ticket.</p>
                <form onSubmit={open} className="request-form">
                  <div className="field-group">
                    <label htmlFor="conversation-reference">Support reference</label>
                    <input
                      id="conversation-reference"
                      className="form-field font-mono"
                      required
                      value={reference}
                      onChange={(event) => setReference(event.target.value)}
                      placeholder="TWS-XXXXXXXXXX"
                      autoComplete="off"
                      spellCheck={false}
                    />
                  </div>
                  <div className="field-group">
                    <label htmlFor="conversation-token">Private access token</label>
                    <input
                      id="conversation-token"
                      className="form-field font-mono"
                      required
                      value={token}
                      onChange={(event) => setToken(event.target.value)}
                      placeholder="Paste the token provided when you opened the request"
                      autoComplete="off"
                      spellCheck={false}
                    />
                  </div>
                  <div className="notice security-notice">
                    <LockKeyhole size={18} />
                    <span>Your access token works like a password. Keep it private and never post it publicly.</span>
                  </div>
                  {error && <p role="alert" className="form-error">{error}</p>}
                  <button className="btn btn-primary w-full mt-5" disabled={busy} type="submit">
                    {busy ? <LoaderCircle className="animate-spin" size={17} /> : <MessageCircle size={17} />}
                    {busy ? "Opening conversation…" : "Open conversation"}
                  </button>
                </form>
              </div>
            ) : (
              <div className="conversation-shell">
                <div className="conversation-header">
                  <div>
                    <span className="conversation-kicker">Support conversation</span>
                    <h1>{subject || "Support conversation"}</h1>
                    <p>{reference} · Messages refresh automatically</p>
                  </div>
                  <button type="button" className="conversation-close" onClick={() => setActive(false)} aria-label="Close conversation">
                    <X size={18} />
                  </button>
                </div>

                <div className="conversation-messages">
                  {messages.map((message) => (
                    <article key={message.id} className={`conversation-message ${message.sender === "STAFF" ? "support" : "customer"}`}>
                      <div className="conversation-message-sender">{message.sender === "STAFF" ? "Support team" : "You"}</div>
                      <p>{message.body}</p>
                      {message.attachments?.map((attachment) => (
                        <button type="button" key={attachment.id} onClick={() => void download(attachment.id, attachment.filename)} className="conversation-attachment">
                          <FileText size={14} />
                          <span>{attachment.filename} · {formatFileSize(attachment.size)}</span>
                        </button>
                      ))}
                      <time dateTime={message.createdAt}>{new Date(message.createdAt).toLocaleString()}</time>
                    </article>
                  ))}
                  {messages.length === 0 && <p className="conversation-empty">Your conversation is ready. Send a message below.</p>}
                </div>

                <form onSubmit={send} className="conversation-composer">
                  <label htmlFor="conversation-body">Write a message</label>
                  <textarea
                    id="conversation-body"
                    className="form-field"
                    maxLength={8000}
                    value={body}
                    onChange={(event) => setBody(event.target.value)}
                    placeholder="Write a message to the support team…"
                  />
                  <div className="conversation-composer-actions">
                    <label
                      htmlFor="conversation-files"
                      className="btn conversation-file-button"
                      role="button"
                      tabIndex={0}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          document.getElementById("conversation-files")?.click();
                        }
                      }}
                    >
                      <Paperclip size={15} /> Add screenshot or file
                    </label>
                    <input
                      id="conversation-files"
                      type="file"
                      multiple
                      accept="image/png,image/jpeg,image/webp,image/gif,application/pdf,text/plain,text/csv,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                      className="conversation-file-input"
                      onChange={(event) => setFiles(event.target.files)}
                    />
                    <button className="btn btn-primary" disabled={busy || (!body.trim() && !selectedFiles.length)} type="submit">
                      {busy ? <LoaderCircle size={15} className="animate-spin" /> : <Send size={15} />}
                      Send message
                    </button>
                  </div>
                  {selectedFiles.length > 0 && (
                    <p className="conversation-file-list">{selectedFiles.map((file) => `${file.name} (${formatFileSize(file.size)})`).join(" · ")}</p>
                  )}
                  <p className="conversation-file-help">Images, PDF, TXT, CSV and DOCX. Maximum 4 files, 5 MB each. Never upload recovery phrases, private keys, or passwords.</p>
                </form>
              </div>
            )}
            {error && active && <p role="alert" className="form-error conversation-error">{error}</p>}
          </div>

          <aside className="request-aside" aria-label="Conversation safety information">
            <div className="request-aside-card aside-security">
              <div className="aside-icon"><ShieldCheck size={20} /></div>
              <h2>Your conversation is private</h2>
              <p>Only use the reference and token provided with your request. Support will never ask for your recovery phrase or private key.</p>
            </div>
            <div className="request-aside-card">
              <div className="aside-icon"><ShieldAlert size={20} /></div>
              <h2>Before you send</h2>
              <ol className="aside-steps">
                <li><span>1</span>Remove any secrets or one-time codes.</li>
                <li><span>2</span>Use public transaction IDs instead of wallet credentials.</li>
                <li><span>3</span>Keep your access token for future visits.</li>
              </ol>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
