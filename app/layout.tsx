import type {Metadata} from "next";
import "./globals.css";
import {SiteNav} from "@/components/site-nav";
import {SiteFooter} from "@/components/site-footer";
export const metadata:Metadata={title:"Trustwalletsupport — Help & Support",description:"Independent help and support conversations for Trust Wallet users.",metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL||"https://trustwalletsupport.example")};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><SiteNav/><main>{children}</main><SiteFooter/></body></html>}