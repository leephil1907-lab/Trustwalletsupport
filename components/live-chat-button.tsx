"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, MessageCircle } from "lucide-react";

export function LiveChatButton() {
  const pathname = usePathname();

  if (pathname.startsWith("/admin") || pathname === "/conversation" || pathname.startsWith("/conversation/")) return null;

  return (
    <Link href="/conversation" className="live-chat-button" aria-label="Open support chat">
      <span className="live-chat-icon">
        <MessageCircle size={20} />
        <span className="live-chat-dot" aria-hidden="true" />
      </span>
      <span className="live-chat-copy">
        <strong>Live chat</strong>
        <small>Private support</small>
      </span>
      <ArrowUpRight size={16} />
    </Link>
  );
}
