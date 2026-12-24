import type { Metadata } from "next";
import "./globals.css";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Trustwallet Support",
  description: "Independent wallet help, troubleshooting guides, and private support conversations.",
  applicationName: "Trustwallet Support",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://trustwalletsupport.example"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <SiteNav />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
