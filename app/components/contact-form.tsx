"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setTimeout(() => {
      setStatus("success");
    }, 1200);
  };

  if (status === "success") {
    return (
      <div className="rounded-[8px] bg-[var(--color-bg-dark)] p-8 text-center shadow-lg border border-[var(--color-border-dark)]">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="mt-4 font-[family-name:var(--font-cormorant)] text-2xl font-semibold italic text-[var(--color-text-light)]">
          Dziękujemy za wiadomość!
        </h3>
        <p className="mt-2 text-sm text-[var(--color-text-muted)]">
          Skontaktujemy się z Państwem najszybciej jak to możliwe w celu potwierdzenia rezerwacji.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-bold uppercase tracking-wider text-[var(--color-gold)] hover:text-[var(--color-gold-light)]"
        >
          Wróć do formularza
        </button>
      </div>
    );
  }

  const inputClasses = "w-full rounded-[6px] border border-[var(--color-border-light)] bg-[var(--color-bg-card)] px-4 py-3.5 text-sm text-[var(--color-text-dark)] placeholder-[var(--color-text-mid)]/60 transition-colors focus:border-[var(--color-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)]";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="sr-only">Imię i nazwisko</label>
          <input
            id="name"
            type="text"
            required
            placeholder="Imię i nazwisko"
            className={inputClasses}
          />
        </div>
        <div>
          <label htmlFor="phone" className="sr-only">Telefon</label>
          <input
            id="phone"
            type="tel"
            required
            placeholder="Numer telefonu"
            className={inputClasses}
          />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="date" className="sr-only">Data</label>
          <input
            id="date"
            type="date"
            className={inputClasses}
          />
        </div>
        <div>
          <label htmlFor="guests" className="sr-only">Liczba osób</label>
          <select id="guests" className={inputClasses}>
            <option value="">Liczba osób</option>
            <option value="1">1 osoba</option>
            <option value="2">2 osoby</option>
            <option value="3">3 osoby</option>
            <option value="4">4 osoby</option>
            <option value="5+">5 i więcej</option>
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="message" className="sr-only">Wiadomość / Życzenia specjalne</label>
        <textarea
          id="message"
          rows={4}
          placeholder="Twoja wiadomość lub życzenia specjalne..."
          className={inputClasses}
        />
      </div>
      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-[6px] bg-[#C72027] px-6 py-4 text-base font-bold text-white shadow-[0_12px_32px_rgba(199,32,39,0.25)] transition-colors hover:bg-[#E3262D] focus:outline-none focus:ring-2 focus:ring-[#C72027] focus:ring-offset-2 focus:ring-offset-[var(--color-bg-warm)] disabled:opacity-70"
      >
        {status === "submitting" ? "Wysyłanie..." : "Wyślij zapytanie o rezerwację"}
      </button>
    </form>
  );
}
