"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { contact, navItems } from "../data";

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Detect scroll to toggle frosted-glass appearance
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close drawer on Escape key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const close = useCallback(() => setIsOpen(false), []);

  return (
    <>
      {/* ── Main header bar ───────────────────────────────── */}
      <header
        className={[
          "fixed inset-x-0 top-0 z-50 text-white transition-all duration-500 ease-in-out",
          scrolled
            ? "border-b border-white/10 bg-[var(--color-bg-dark)]/90 shadow-lg backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        ].join(" ")}
      >
        <nav
          className="relative mx-auto flex h-20 w-full max-w-7xl items-center justify-between gap-3 px-4 pr-16 sm:px-6 lg:px-8 lg:h-24 lg:pr-8"
          aria-label="Główna nawigacja"
        >
          {/* Logo */}
          <a
            href="#start"
            className="group flex min-w-0 items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-gold)]"
            onClick={close}
          >
            <span className="shrink-0 drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
              <Image
                src="/logo.png"
                alt="Mała Italia Logo"
                width={200}
                height={80}
                className="h-16 w-auto object-contain lg:h-20"
                style={{ width: "auto" }}
                priority
              />
            </span>
          </a>

          {/* Desktop nav links */}
          <div className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-[var(--color-text-light)]/80 transition-colors duration-200 hover:text-[var(--color-gold)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-gold)]"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA buttons */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={contact.phoneHref}
              className="rounded-[6px] border border-[var(--color-gold)]/40 px-4 py-2.5 text-sm font-bold text-[var(--color-gold-light)] transition duration-200 hover:border-[var(--color-gold)] hover:bg-[var(--color-gold)]/12 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-gold)]"
            >
              Zadzwoń
            </a>
            <a
              href="#kontakt"
              className="rounded-[6px] bg-[#C72027] px-5 py-2.5 text-sm font-bold text-white shadow-[0_8px_24px_rgba(199,32,39,0.30)] transition duration-200 hover:bg-[#E3262D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-gold)]"
            >
              Zarezerwuj stolik
            </a>
          </div>

          {/* Mobile hamburger button */}
          <button
            type="button"
            className="absolute right-4 top-1/2 z-[70] flex h-10 w-10 shrink-0 -translate-y-1/2 items-center justify-center rounded-[6px] border border-[var(--color-gold)]/50 bg-[#C72027] shadow-[0_6px_20px_rgba(199,32,39,0.30)] transition duration-200 hover:bg-[#E3262D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-gold)] sm:right-6 lg:hidden"
            aria-label={isOpen ? "Zamknij menu" : "Otwórz menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-drawer"
            onClick={() => setIsOpen((v) => !v)}
          >
            <span className="relative block h-4 w-5" aria-hidden="true">
              <span
                className={`absolute left-0 top-0 h-0.5 w-5 rounded-full bg-white transition-all duration-300 ${isOpen ? "translate-y-[7px] rotate-45" : ""
                  }`}
              />
              <span
                className={`absolute left-0 top-[7px] h-0.5 w-5 rounded-full bg-white transition-all duration-300 ${isOpen ? "scale-x-0 opacity-0" : "opacity-100"
                  }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-0.5 w-5 rounded-full bg-white transition-all duration-300 ${isOpen ? "-translate-y-[7px] -rotate-45" : ""
                  }`}
              />
            </span>
          </button>
        </nav>
      </header>

      {/* ── Mobile drawer backdrop ─────────────────────────── */}
      <div
        aria-hidden="true"
        onClick={close}
        className={[
          "fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm transition-all duration-300 ease-in-out lg:hidden",
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        ].join(" ")}
      />

      {/* ── Mobile drawer panel ───────────────────────────── */}
      <div
        id="mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Menu nawigacyjne"
        className={[
          "fixed right-0 top-0 z-[65] flex h-full w-[min(320px,85vw)] flex-col border-l border-white/10 bg-[var(--color-bg-dark)]/95 shadow-[-24px_0_80px_rgba(0,0,0,0.6)] backdrop-blur-2xl transition-transform duration-400 ease-in-out lg:hidden",
          isOpen ? "translate-x-0" : "translate-x-full",
        ].join(" ")}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
          <a href="#start" onClick={close} className="shrink-0">
            <Image
              src="/logo.png"
              alt="Mała Italia Logo"
              width={160}
              height={60}
              className="h-10 w-auto object-contain"
              style={{ width: "auto" }}
            />
          </a>
          <button
            type="button"
            onClick={close}
            className="flex h-9 w-9 items-center justify-center rounded-[6px] border border-white/15 text-white/70 transition hover:border-white/30 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
            aria-label="Zamknij menu"
          >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4" aria-hidden="true">
              <path d="M2 2l12 12M14 2L2 14" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Drawer nav links */}
        <nav aria-label="Menu mobilne" className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="flex flex-col gap-0.5">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="flex items-center gap-3 rounded-[8px] px-4 py-3.5 text-base font-semibold text-[var(--color-text-light)] transition-colors duration-150 hover:bg-[var(--color-primary)]/15 hover:text-[var(--color-gold)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
                  onClick={close}
                >
                  <span className="text-[var(--color-gold)]/60 text-xs" aria-hidden="true">✦</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Separator */}
          <div className="mx-4 my-4 h-px bg-white/8" />

          {/* CTA buttons */}
          <div className="flex flex-col gap-3 px-1">
            <a
              href={contact.phoneHref}
              className="flex items-center justify-center gap-2 rounded-[8px] border border-[var(--color-gold)]/40 px-4 py-3.5 text-sm font-bold text-[var(--color-gold-light)] transition hover:border-[var(--color-gold)] hover:bg-[var(--color-gold)]/12 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
              onClick={close}
            >
              Zadzwoń teraz
            </a>
            <a
              href="#kontakt"
              className="flex items-center justify-center rounded-[8px] bg-[#C72027] px-4 py-3.5 text-sm font-bold text-white shadow-[0_8px_24px_rgba(199,32,39,0.30)] transition hover:bg-[#E3262D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
              onClick={close}
            >
              Rezerwacja / Kontakt
            </a>
          </div>
        </nav>

        {/* Drawer footer */}
        <div className="border-t border-white/8 px-5 py-4">
          <p className="text-xs text-[var(--color-text-light)]/40 text-center">Ristorante Italiano Mała Italia</p>
        </div>
      </div>
    </>
  );
}
