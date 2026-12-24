"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandMark } from "@/components/brand-logo";

const links = [
  ["Support", "/support"],
  ["Help Center", "/help"],
  ["Wallets", "/wallets"],
  ["Conversation", "/conversation"],
  ["Track request", "/track"],
];

export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header className="site-header">
      <div className="container h-full flex items-center justify-between">
        <Link href="/" className="brand-link" onClick={() => setOpen(false)}>
          <BrandMark />
          <span className="brand-name">
            Trustwallet Support
            <span className="brand-subtitle">Support team</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
          {links.map(([label, href]) => (
            <Link
              className={`nav-link${pathname === href ? " active" : ""}`}
              href={href}
              key={href}
              aria-current={pathname === href ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>

        <Link href="/request" className={`btn btn-primary hidden lg:inline-flex${pathname === "/request" ? " active" : ""}`}>
          Get support <ArrowUpRight size={15} />
        </Link>
        <button
          type="button"
          className="lg:hidden menu-toggle"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden bg-white border-b"
          >
            <div className="container py-4 grid gap-1">
              {links.map(([label, href]) => (
                <Link
                  onClick={() => setOpen(false)}
                  className={`mobile-nav-link${pathname === href ? " active" : ""}`}
                  href={href}
                  key={href}
                  aria-current={pathname === href ? "page" : undefined}
                >
                  {label}
                </Link>
              ))}
              <Link onClick={() => setOpen(false)} href="/request" className="btn btn-primary mt-3">
                Submit a request <ArrowUpRight size={15} />
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
