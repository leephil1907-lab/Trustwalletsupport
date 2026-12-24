"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown, ExternalLink, Menu, X } from "lucide-react";
import { BrandMark } from "@/components/brand-logo";

const primaryLinks = [
  ["Help Center", "/help"],
  ["Wallets", "/wallets"],
];

const supportLinks = [
  ["Help & Support", "/support"],
  ["Submit a request", "/request"],
  ["Your conversation", "/conversation"],
  ["Track request", "/track"],
];

const statusUrl = "https://status.trustwallet.com/posts/dashboard";

export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const desktopDropdownRef = useRef<HTMLDetailsElement>(null);
  const mobileDropdownRef = useRef<HTMLDetailsElement>(null);
  const reduceMotion = useReducedMotion();
  const supportActive = supportLinks.some(([, href]) => pathname === href);

  useEffect(() => {
    setOpen(false);
    desktopDropdownRef.current?.removeAttribute("open");
    mobileDropdownRef.current?.removeAttribute("open");
  }, [pathname]);

  useEffect(() => {
    const closeOnOutsideClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (desktopDropdownRef.current && !desktopDropdownRef.current.contains(target)) {
        desktopDropdownRef.current.removeAttribute("open");
      }
      if (mobileDropdownRef.current && !mobileDropdownRef.current.contains(target)) {
        mobileDropdownRef.current.removeAttribute("open");
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      desktopDropdownRef.current?.removeAttribute("open");
      mobileDropdownRef.current?.removeAttribute("open");
      setOpen(false);
    };
    document.addEventListener("click", closeOnOutsideClick);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("click", closeOnOutsideClick);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="container h-full flex items-center justify-between">
        <Link href="/" className="brand-link" onClick={() => setOpen(false)}>
          <BrandMark />
          <span className="brand-name">
            Trust Wallet Support
            <span className="brand-subtitle">Help &amp; Support</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-5" aria-label="Main navigation">
          <details ref={desktopDropdownRef} className="nav-dropdown">
            <summary className={`nav-link nav-dropdown-summary${supportActive ? " active" : ""}`}>
              Support <ChevronDown size={14} className="dropdown-chevron" />
            </summary>
            <div className="dropdown-menu">
              {supportLinks.map(([label, href]) => (
                <Link
                  href={href}
                  key={href}
                  onClick={(event) => event.currentTarget.closest("details")?.removeAttribute("open")}
                >
                  {label}
                </Link>
              ))}
            </div>
          </details>

          {primaryLinks.map(([label, href]) => (
            <Link
              className={`nav-link${pathname === href ? " active" : ""}`}
              href={href}
              key={href}
              aria-current={pathname === href ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
          <a className="nav-link nav-status" href={statusUrl} target="_blank" rel="noreferrer">
            Status <ExternalLink size={12} />
          </a>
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
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
            className="lg:hidden overflow-hidden bg-white border-b"
          >
            <div className="container py-4 grid gap-1">
              <details ref={mobileDropdownRef} className="mobile-dropdown">
                <summary className="mobile-nav-link">Support <ChevronDown size={14} className="dropdown-chevron" /></summary>
                <div className="mobile-dropdown-menu">
                  {supportLinks.map(([label, href]) => (
                    <Link onClick={() => setOpen(false)} href={href} key={href}>{label}</Link>
                  ))}
                </div>
              </details>

              {primaryLinks.map(([label, href]) => (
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
              <a href={statusUrl} target="_blank" rel="noreferrer" className="mobile-nav-link mobile-status-link">
                System status <ExternalLink size={13} />
              </a>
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
