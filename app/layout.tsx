import type { Metadata } from "next";
import "./globals.css";
import { LiveChatButton } from "@/components/live-chat-button";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { SupportSessionProvider } from "@/components/support-session-provider";

const description = "Get help with Trust Wallet, browse support guides, and check the latest system status.";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  title: "Trust Wallet Support",
  description,
  applicationName: "Trust Wallet Support",
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  icons: { icon: "/images/trust-wallet-icon.webp" },
  openGraph: {
    title: "Trust Wallet Support",
    description,
    siteName: "Trust Wallet Support",
    images: siteUrl
      ? [
          {
            url: "/images/trust-wallet-logo.png",
            width: 1600,
            height: 433,
            alt: "Trust Wallet",
          },
        ]
      : undefined,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SupportSessionProvider>
          <a href="#main-content" className="skip-link">Skip to content</a>
          <SiteNav />
          <main id="main-content">{children}</main>
          <SiteFooter />
          <LiveChatButton />
        </SupportSessionProvider>
      </body>
    </html>
  );
}
