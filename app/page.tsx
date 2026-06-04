import { SiteHeader } from "./components/site-header";
import { SectionHeading } from "./components/section-heading";
import { ContactForm } from "./components/contact-form";
import Image from "next/image";
import { Flame, UtensilsCrossed, Pizza, Wine, MapPin, Phone, Mail, Clock, CakeSlice } from "lucide-react";
import {
  contact,
  menuCategories,
  navItems,
  openingHours,
  reviews,
  trustBadges,
  trustStats,
  whyChooseUs,
} from "./data";

const shell = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8";

const primaryButton =
  "inline-flex min-h-12 w-full items-center justify-center rounded-[6px] bg-[#C8A96E] px-6 py-3 text-base font-bold text-[#0A150D] shadow-[0_12px_32px_rgba(200,169,110,0.30)] transition hover:bg-[#DBB87A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A96E] sm:w-auto";

const goldButton =
  "inline-flex min-h-12 w-full items-center justify-center rounded-[6px] border-2 border-[#C72027] px-6 py-3 text-base font-bold text-[#C72027] transition hover:bg-[#C72027]/8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C72027] sm:w-auto";

function StarIcon({ className = "h-4 w-4" }: Readonly<{ className?: string }>) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className={className} aria-hidden="true">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

function GoogleIcon({ className = "h-6 w-6" }: Readonly<{ className?: string }>) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Mała Italia Gorlice",
  description:
    "Autentyczna kuchnia włoska w Gorlicach. Prawdziwa pizza, domowe makarony i wyborne włoskie desery w kameralnym klimacie.",
  email: contact.email,
  servesCuisine: ["kuchnia włoska", "pizza", "makarony"],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Gorlice",
    addressCountry: "PL",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }}
      />
      <SiteHeader />
      <main>
        <HeroSection />
        <MenuSection />
        <TrustSection />
        <ReviewsSection />
        <AboutSection />
        <SpecialtiesSection />
        <GallerySection />
        <ContactSection />
        <WhySection />
      </main>
      <Footer />
    </>
  );
}

/* ── 1. Hero ─────────────────────────────────────────────── */

function HeroSection() {
  return (
    <section
      id="start"
      className="relative min-h-[92svh] overflow-hidden bg-[var(--color-bg-dark)] pt-24 lg:pt-28 text-white"
    >
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/video_hero_long.mp4.mov" type="video/mp4" />
      </video>

      {/* Overlay: Deep green vignette instead of red/black */}
      <div className="absolute inset-0 bg-[var(--color-bg-dark)]/70" />

      {/* Bottom vignette for smooth transition */}
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[var(--color-bg-dark)] to-transparent z-10" />

      <div
        className={`${shell} relative z-10 flex min-h-[calc(92svh-5rem)] flex-col justify-center py-14 sm:py-20`}
      >
        <div className="max-w-[22rem] sm:max-w-3xl">
          {/* Eyebrow */}
          <div className="animate-fade-up flex items-center gap-3">
            <div className="h-px w-8 bg-[var(--color-gold)]/60" />
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-gold-light)]">
              Ristorante Italiano · Gorlice
            </p>
            <div className="h-px w-8 bg-[var(--color-gold)]/60" />
          </div>

          <h1 className="animate-fade-up delay-75 mt-6 font-[family-name:var(--font-cormorant)] text-6xl font-semibold italic leading-[0.9] tracking-wide text-white min-[430px]:text-7xl sm:text-9xl">
            Mała Italia
          </h1>
          <p className="animate-fade-up delay-150 mt-5 font-[family-name:var(--font-cormorant)] text-2xl font-semibold leading-tight text-[var(--color-gold)] min-[430px]:text-3xl sm:text-4xl">
            Serce Italii na Twoim talerzu.
          </p>
          <p className="animate-fade-up delay-225 mt-6 max-w-xl text-base leading-8 text-[var(--color-text-light)]/80 sm:text-lg">
            Prawdziwa włoska pizza z pieca, ręcznie wyrabiane makarony, desery rozpływające się w ustach i starannie dobrane wina. Odkryj smak prawdziwej Italii w Gorlicach.
          </p>

          {/* Google rating badge */}
          <div className="animate-fade-up delay-300 mt-8 inline-flex items-center gap-3 rounded-[6px] border border-white/12 bg-black/30 px-4 py-2.5 backdrop-blur-sm">
            <GoogleIcon className="h-5 w-5 shrink-0" />
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-bold text-white">4.8</span>
              <div className="flex text-[#FBBC05]">
                {[1, 2, 3, 4, 5].map((i) => (
                  <StarIcon key={i} className="h-3.5 w-3.5" />
                ))}
              </div>
              <span className="text-xs text-white/55">· Setki opinii zadowolonych gości</span>
            </div>
          </div>

          <div className="animate-fade-up delay-300 mt-7 flex flex-col gap-3 sm:flex-row">
            <a href="#menu" className={primaryButton}>
              Zobacz menu
            </a>
            <a href="#kontakt" className={`${goldButton}`}>
              Zarezerwuj stolik
            </a>
          </div>
        </div>

        {/* Trust badges */}
        <ul className="animate-fade-up delay-400 mt-10 grid max-w-3xl gap-3 sm:grid-cols-3">
          {trustBadges.map((badge) => (
            <li
              key={badge}
              className="flex items-center gap-2.5 rounded-[6px] border border-[var(--color-gold)]/20 bg-white/5 px-4 py-3 text-sm font-semibold text-[var(--color-text-light)] backdrop-blur"
            >
              <span className="text-[var(--color-gold)] text-base shrink-0" aria-hidden="true">✦</span>
              {badge}
            </li>
          ))}
        </ul>

        {/* Scroll indicator */}
        <div className="animate-fade-in delay-500 mt-14 hidden sm:flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-white/32">
          <span>Przewiń w dół</span>
          <svg viewBox="0 0 16 24" className="h-5 w-3 text-[var(--color-gold)]/60" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <rect x="1" y="1" width="14" height="22" rx="7" />
            <line x1="8" y1="6" x2="8" y2="11" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </section>
  );
}

/* ── 2. Menu ─────────────────────────────────────────────── */

const categoryRomanIndex: Record<string, string> = {
  "Antipasti": "I",
  "Primi Piatti": "II",
  "Pizza": "III",
  "Secondi Piatti": "IV",
  "Insalate": "V",
  "Dolci": "VI",
  "Bevande e Vini": "VII",
};

function MenuSection() {
  return (
    <section id="menu" className="overflow-hidden bg-[var(--color-bg-dark)]">
      {/* Editorial header */}
      <div className="relative min-h-[280px] bg-[var(--color-bg-mid)] py-16 text-white sm:py-20">
        <div className="absolute inset-0 italian-grid opacity-40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(26,79,42,0.25),transparent_65%)]" />

        <div className={`${shell} relative`}>
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-gold)]">
              ✦ Il Nostro Menu ✦
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-cormorant)] text-5xl font-semibold italic leading-[0.95] sm:text-6xl lg:text-7xl">
              Smak tradycji,<br />bez drogi na skróty.
            </h2>
            <p className="mt-5 max-w-lg text-base leading-8 text-[var(--color-text-light)]/70">
              Używamy tylko najwyższej jakości składników importowanych bezpośrednio z Włoch. Odkryj bogactwo naszej karty i znajdź swoje ulubione danie.
            </p>
          </div>
        </div>
      </div>

      {/* Menu cards */}
      <div className="relative bg-[var(--color-bg-dark)] pb-20 pt-14 sm:pb-24">
        <div className="absolute inset-0 italian-grid opacity-25" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(200,169,110,0.05),transparent_55%)]" />

        <div className={`${shell} relative`}>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {menuCategories.map((category, i) => (
              <article
                key={category.name}
                className="animate-fade-up group relative overflow-hidden rounded-[8px] border border-white/8 bg-white/[0.03] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-gold)]/30 hover:bg-white/[0.06] hover:shadow-[0_24px_64px_rgba(0,0,0,0.45),inset_0_0_0_1px_rgba(200,169,110,0.15)]"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                {/* Ghost Roman numeral */}
                <span
                  className="pointer-events-none absolute -right-2 -top-3 select-none font-[family-name:var(--font-cormorant)] italic font-bold leading-none text-white/[0.03]"
                  style={{ fontSize: "5.5rem" }}
                  aria-hidden="true"
                >
                  {categoryRomanIndex[category.name] ?? "—"}
                </span>

                {/* Accent top border — animates on hover */}
                <div className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#1A4F2A] to-[#C8A96E] transition-transform duration-500 group-hover:scale-x-100" />

                <div className="relative p-6">
                  {/* Category header */}
                  <div className="border-b border-[var(--color-border-dark)] pb-4">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center text-[var(--color-gold)] leading-none" aria-label={category.name}>
                        {category.icon}
                      </div>
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="font-[family-name:var(--font-cormorant)] italic text-[14px] font-semibold tracking-[0.1em] text-[var(--color-gold)]" aria-hidden="true">
                            {categoryRomanIndex[category.name] ?? "—"}
                          </span>
                          <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-semibold text-white">
                            {category.name}
                          </h3>
                        </div>
                        <p className="mt-0.5 text-xs italic text-[var(--color-gold)]/60">
                          {category.note}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Dish list */}
                  <div className="mt-5 space-y-4">
                    {category.items.map((item) => (
                      <div key={item.name} className="flex items-start gap-2.5">
                        <span
                          className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[var(--color-gold)]/55"
                          aria-hidden="true"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline justify-between gap-3">
                            <h4 className="flex items-center gap-1.5 text-sm font-bold text-[var(--color-text-light)]">
                              {item.name}
                              {item.spicy && (
                                <Flame className="h-4 w-4 text-amber-400" aria-label="Pikantne" />
                              )}
                            </h4>
                          </div>
                          <p className="mt-1 text-xs leading-5 text-[var(--color-text-light)]/50">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#kontakt" className={primaryButton}>
              Zarezerwuj stolik
            </a>
            <a href={contact.facebookHref} target="_blank" rel="noreferrer" className={goldButton}>
              Bądź na bieżąco na FB
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 3. Trust ────────────────────────────────────────────── */

function TrustSection() {
  return (
    <section
      id="opinie"
      className="relative overflow-hidden bg-[var(--color-bg-mid)] py-20 text-white sm:py-24"
    >
      <div className="absolute inset-0 italian-grid opacity-45" />
      <div className="absolute left-1/4 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-[var(--color-primary)]/10 blur-3xl" />
      <div className="absolute right-0 bottom-0 h-60 w-60 rounded-full bg-[var(--color-gold)]/10 blur-3xl" />

      <div className={`${shell} relative`}>
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
          <SectionHeading
            eyebrow="Zaufanie gości"
            title="Setki opinii w Google. Gorlice kocha włoski smak."
            description="Nie uznajemy kompromisów. Każda pizza, każde risotto i deser to nasza pasja. Prawie maksymalna ocena od naszych gości jest na to najlepszym dowodem."
            inverted
          />

          <div className="rounded-[8px] border border-[var(--color-border-dark)] bg-white/5 p-6 shadow-[0_28px_80px_rgba(0,0,0,0.35)] backdrop-blur sm:p-8">
            <div className="flex items-start gap-5">
              <div>
                <p className="font-[family-name:var(--font-cormorant)] text-6xl font-semibold italic leading-none text-[var(--color-gold)] sm:text-7xl">
                  4.8
                </p>
                <div className="mt-2.5 flex gap-1 text-[#FBBC05]">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <StarIcon key={i} className="h-5 w-5" />
                  ))}
                </div>
                <p className="mt-2 text-sm text-[var(--color-text-light)]/60">
                  Setki opinii w Google
                </p>
              </div>
              <div className="ml-auto">
                <GoogleIcon className="h-10 w-10 opacity-90" />
              </div>
            </div>

            <p className="mt-6 border-t border-white/8 pt-6 leading-8 text-[var(--color-text-light)]/80">
              Nasze zaangażowanie zostało docenione przez setki odwiedzających nas gości. Od pysznej margherity, po aromatyczne trufle. Sprawdź, co o nas mówią.
            </p>
            <a
              href={contact.googleReviewsHref}
              target="_blank"
              rel="noreferrer"
              className={`${primaryButton} mt-7`}
            >
              Czytaj opinie w Google
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {trustStats.map((stat) => (
            <article
              key={stat.label}
              className="rounded-[8px] border border-white/8 bg-[var(--color-bg-dark)]/80 p-5"
            >
              <p className="font-[family-name:var(--font-cormorant)] text-4xl italic font-semibold text-[var(--color-gold)]">
                {stat.value}
              </p>
              <h3 className="mt-3 text-sm font-bold uppercase tracking-wide text-white">
                {stat.label}
              </h3>
              <p className="mt-3 text-sm leading-6 text-[var(--color-text-light)]/70">
                {stat.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── 4. Reviews Marquee ──────────────────────────────────── */

function ReviewsSection() {
  return (
    <section className="bg-[var(--color-bg-warm)]">
      {/* Brand strip */}
      <div className="bg-[var(--color-bg-dark)] px-4 py-3">
        <div className={`${shell} flex items-center justify-between gap-6 overflow-hidden`}>
          <div className="flex items-center gap-5">
            {["Włoska·1", "Pizza·1", "Tiramisu·1", "Makarony·1", "Wino·1", "Risotto·1", "Włoska·2", "Pizza·2"].map((w) => (
              <span key={w} className="shrink-0 text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-gold)]/70">
                {w.replace(/·\d$/, "")}
              </span>
            ))}
          </div>
          <div className="hidden shrink-0 items-center gap-2 sm:flex">
            <div className="flex text-[#FBBC05]">
              {[1, 2, 3, 4, 5].map((i) => <StarIcon key={i} className="h-3 w-3" />)}
            </div>
            <span className="text-xs font-bold text-white">4.8</span>
            <span className="text-xs text-white/40">· Google</span>
          </div>
        </div>
      </div>

      <div className={`${shell} py-20 sm:py-24`}>
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-primary)]">
              ✦ Co mówią goście ✦
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-cormorant)] italic text-5xl font-semibold leading-[0.98] text-[var(--color-text-dark)] sm:text-6xl">
              Słowa tych, którzy spróbowali.
            </h2>
            <p className="mt-5 max-w-lg text-base leading-8 text-[var(--color-text-mid)]">
              Gorlice doceniają jakość i rzemiosło w każdym detalu. Odkryj wrażenia i szczere opinie ludzi z naszej wspaniałej społeczności.
            </p>
          </div>

          {/* Badge reference */}
          <div className="card-lift rounded-[8px] border border-[var(--color-border-light)] bg-white p-7 shadow-[0_20px_60px_rgba(10,21,13,0.06)]">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gray-100 bg-white shadow-sm">
                <GoogleIcon className="h-8 w-8" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-text-mid)]">
                  Google Reviews
                </p>
                <p className="mt-0.5 font-[family-name:var(--font-cormorant)] text-4xl italic font-semibold text-[var(--color-text-dark)]">
                  4.8 / 5
                </p>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <div className="flex gap-0.5 text-[#FBBC05]">
                {[1, 2, 3, 4, 5].map((i) => (
                  <StarIcon key={i} className="h-5 w-5" />
                ))}
              </div>
              <span className="text-sm text-[var(--color-text-mid)]">
                opinie zadowolonych gości
              </span>
            </div>
            <div className="mt-5 border-t border-[var(--color-border-light)] pt-5">
              <a
                href={contact.googleReviewsHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--color-primary)] transition hover:underline"
              >
                Zobacz wszystkie opinie
                <svg viewBox="0 0 16 16" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
                  <path fillRule="evenodd" d="M4.22 11.78a.75.75 0 0 1 0-1.06L9.44 5.5H5.75a.75.75 0 0 1 0-1.5h5.5a.75.75 0 0 1 .75.75v5.5a.75.75 0 0 1-1.5 0V6.56l-5.22 5.22a.75.75 0 0 1-1.06 0Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Marquee loop */}
        <div className="marquee-mask mt-12 overflow-hidden">
          <div className="animate-marquee flex w-max gap-4">
            {[...reviews, ...reviews].map((review, index) => (
              <article
                key={`${review.author}-${index}`}
                className="flex w-[300px] shrink-0 flex-col rounded-[8px] border border-[var(--color-border-light)] bg-[var(--color-bg-card)] p-5 shadow-[0_12px_36px_rgba(10,21,13,0.04)] transition hover:shadow-[0_20px_56px_rgba(10,21,13,0.08)] hover:-translate-y-1 sm:w-[340px]"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
                    style={{ backgroundColor: review.avatarColor }}
                    aria-hidden="true"
                  >
                    {review.initial}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[var(--color-text-dark)]">
                      {review.author}
                    </p>
                    <p className="truncate text-xs text-[var(--color-text-mid)]">
                      {review.role}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2">
                  <div className="flex gap-0.5 text-[#FBBC05]">
                    {Array.from({ length: review.rating }, (_, i) => i + 1).map((n) => (
                      <StarIcon key={n} className="h-4 w-4" />
                    ))}
                  </div>
                  <span className="text-xs text-[var(--color-text-mid)]">{review.date}</span>
                </div>

                <p className="mt-3 flex-1 text-sm leading-6 text-[var(--color-text-dark)]/80">
                  {review.text}
                </p>

                {review.ownerReply ? (
                  <div className="mt-4 rounded-[6px] border border-[var(--color-border-light)] bg-white p-3">
                    <p className="text-[10px] font-bold uppercase tracking-wide text-[var(--color-primary)]">
                      Odpowiedź restauracji
                    </p>
                    <p className="mt-1 text-xs leading-5 text-[var(--color-text-mid)]">
                      {review.ownerReply}
                    </p>
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href={contact.googleReviewsHref}
            target="_blank"
            rel="noreferrer"
            className={`${primaryButton} sm:w-auto`}
          >
            Sprawdź nas w Google Maps
          </a>
        </div>
      </div>
    </section>
  );
}

/* ── 5. About ─────────────────────────────────────────── */

function AboutSection() {
  return (
    <section
      id="o-nas"
      className="relative overflow-hidden bg-[var(--color-bg-warm)] py-20 sm:py-24"
    >
      <div className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] -translate-y-1/4 translate-x-1/4 rounded-full bg-[var(--color-primary)]/5 blur-3xl" />

      <div className={`${shell} relative grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center`}>
        {/* Interior image panel */}
        <div className="gallery-img-wrap relative overflow-hidden rounded-[8px] border border-[var(--color-border-light)] shadow-[0_24px_70px_rgba(10,21,13,0.12)]">
          <div className="relative aspect-[4/5] w-full sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src="/images/restaurant_interior.png"
              alt="Wnętrze Małej Italii"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          {/* Quote overlay */}
          <div className="absolute inset-x-5 bottom-5 rounded-[6px] border border-white/20 bg-[var(--color-bg-dark)]/85 px-5 py-4 backdrop-blur-sm">
            <p className="font-[family-name:var(--font-cormorant)] italic text-lg font-semibold text-[var(--color-text-light)]">
              &ldquo;Z miłości do prostej, bezkompromisowej włoskiej tradycji.&rdquo;
            </p>
            <p className="mt-1.5 text-xs font-bold uppercase tracking-wide text-[var(--color-gold)]">
              ✦ Ristorante Mała Italia
            </p>
          </div>
        </div>

        <div>
          <SectionHeading
            eyebrow="O nas"
            title="Kawałek Italii w sercu Gorlic."
            description="Mała Italia to miejsce tworzone z miłością do autentycznej, włoskiej kuchni. U nas nie ma drogi na skróty – każda pizza to rzemiosło, a każde danie powstaje z pasją."
          />
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {[
              "Autentyczne receptury inspirowane włoskimi tradycjami.",
              "Świeże składniki importowane bez pośredników z Włoch.",
              "Rzemieślnicze podejście do każdego wypiekanego ciasta.",
              "Kameralny klimat idealny na spotkania i kolacje we dwoje.",
            ].map((text) => (
              <div
                key={text}
                className="flex items-start gap-3 rounded-[6px] border border-[var(--color-border-light)] bg-white/70 p-4 backdrop-blur-sm"
              >
                <span className="mt-0.5 shrink-0 text-base font-bold text-[var(--color-primary)]" aria-hidden="true">✦</span>
                <p className="text-sm font-semibold leading-6 text-[var(--color-text-dark)]">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#kontakt" className={primaryButton}>
              Zarezerwuj stolik
            </a>
            <a href="#galeria" className={`${goldButton}`}>
              Obejrzyj galerię
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 6. Specialties ───────────────────────────────────── */

function SpecialtiesSection() {
  const dishes = [
    {
      icon: <UtensilsCrossed className="h-7 w-7" />,
      name: "Tagliatelle al Ragù",
      sub: "Boloński klasyk",
      desc:
        "Świeże, domowe ciasto wstążki w gęstym, powoli duszonym sosie bolońskim z najlepszej jakości mięsa.",
    },
    {
      icon: <Pizza className="h-7 w-7" />,
      name: "Pizza Margherita",
      sub: "Królowa Neapolu",
      desc:
        "Prostota jest najważniejsza. Ciasto dojrzewające, pomidory San Marzano, mozzarella i świeża bazylia.",
    },
    {
      icon: <CakeSlice className="h-7 w-7" />,
      name: "Tiramisù",
      sub: "Rozkosz podniebienia",
      desc:
        "Oryginalny przepis z mascarpone i aromatycznym espresso. Lekki, wilgotny i posypany najlepszym kakao deser.",
    },
    {
      icon: <Wine className="h-7 w-7" />,
      name: "Włoskie Wina",
      sub: "Z toskańskich winnic",
      desc:
        "Starannie wyselekcjonowane wina włoskie, idealnie dopełniające smak mięs, makaronów i naszej pizzy.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[var(--color-bg-dark)] py-20 text-white sm:py-28">
      <div className="absolute inset-0 italian-grid opacity-35" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(26,79,42,0.3),transparent_60%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--color-bg-dark)] to-transparent" />

      <div className={`${shell} relative`}>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-gold)]">
            ✦ Signature Dishes ✦
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-cormorant)] text-5xl italic font-semibold leading-[0.95] text-white sm:text-6xl lg:text-7xl">
            Sztuka włoskiej kuchni.
          </h2>
          <p className="mt-6 text-lg leading-8 text-[var(--color-text-light)]/70">
            Od domowych makaronów po chrupiącą pizzę – to dania, po które nasi goście najchętniej wracają.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {dishes.map((dish) => (
            <div
              key={dish.name}
              className="card-lift group rounded-[8px] border border-white/10 bg-[var(--color-bg-mid)]/80 p-6 backdrop-blur-sm transition hover:border-[var(--color-gold)]/40"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-[8px] border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 text-[var(--color-gold)] transition-all duration-300 group-hover:border-[var(--color-gold)]/60 group-hover:bg-[var(--color-gold)]/20">
                {dish.icon}
              </div>
              <p className="mt-3 text-[11px] font-bold uppercase tracking-wider text-[var(--color-gold)]/80">
                {dish.sub}
              </p>
              <h3 className="mt-1 font-[family-name:var(--font-cormorant)] text-3xl font-semibold text-white">
                {dish.name}
              </h3>
              <div className="mt-3 h-px w-8 bg-[var(--color-gold)]/45 transition-all duration-500 group-hover:w-16 group-hover:bg-[var(--color-gold)]" />
              <p className="mt-4 text-sm leading-6 text-[var(--color-text-light)]/60">
                {dish.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Stats strip equivalent */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-6 rounded-[8px] border border-white/8 bg-white/5 px-6 py-5 backdrop-blur-sm">
          {[
            { v: "100%", l: "włoskich smaków" },
            { v: "4.8", l: "w Google Reviews" },
            { v: "Świeże", l: "Składniki" },
            { v: "Gorlice", l: "Mickiewicza 14" },
          ].map(({ v, l }, i, arr) => (
            <div key={l} className="flex items-center gap-6">
              <div className="text-center">
                <p className="font-[family-name:var(--font-cormorant)] italic text-4xl font-semibold text-[var(--color-gold)]">{v}</p>
                <p className="mt-1 text-xs font-bold uppercase tracking-wide text-[var(--color-text-light)]/60">{l}</p>
              </div>
              {i < arr.length - 1 && (
                <div className="hidden h-10 w-px bg-white/12 sm:block" />
              )}
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a href="#menu" className={primaryButton}>
            Przejrzyj całe menu
          </a>
        </div>
      </div>
    </section>
  );
}

/* ── 7. Gallery ───────────────────────────────────────── */

const galleryItems = [
  {
    title: "Tagliatelle al Ragù",
    subtitle: "Ręcznie wyrabiany makaron",
    imageSrc: "/images/tagliatelle_ragu.png",
    accent: "#C8A96E",
    icon: <UtensilsCrossed className="h-10 w-10" />,
    span: "md:row-span-2",
  },
  {
    title: "Pizza Margherita",
    subtitle: "Z pieca",
    imageSrc: "/images/pizza_margherita.png",
    accent: "#C8A96E",
    icon: <Pizza className="h-10 w-10" />,
    span: "",
  },
  {
    title: "Tiramisù",
    subtitle: "Tradycyjny deser",
    imageSrc: "/images/tiramisu.png",
    accent: "#C8A96E",
    icon: <CakeSlice className="h-10 w-10" />,
    span: "",
  },
  {
    title: "Nasz Lokal",
    subtitle: "Kameralna atmosfera",
    imageSrc: "/images/restaurant_interior.png",
    accent: "#C8A96E",
    icon: <Wine className="h-10 w-10" />,
    span: "",
  },
];

function GallerySection() {
  return (
    <section id="galeria" className="bg-[var(--color-bg-mid)] py-20 text-white sm:py-24">
      <div className={shell}>
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <SectionHeading
            eyebrow="Galeria"
            title="Aperitivo dla oczu."
            description="Zachęcamy do wizyty i spróbowania naszej włoskiej kuchni w przytulnym wnętrzu Małej Italii."
            inverted
          />
          <p className="rounded-[8px] border border-white/8 bg-[var(--color-bg-dark)]/50 p-5 leading-8 text-[var(--color-text-light)]/70">
            Dania Małej Italii bronią się smakiem, ale też wyglądem. Oto mała galeria naszych największych hitów oraz wnętrza, w którym serwujemy La Dolce Vita na co dzień.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {galleryItems.map((item, index) => (
            <figure
              key={item.title}
              className={`gallery-img-wrap rounded-[8px] border border-white/8 ${item.span}`}
            >
              <div className={`relative w-full ${index === 0 ? "h-full min-h-[420px]" : "aspect-[4/3]"}`}>
                <Image
                  src={item.imageSrc}
                  alt={item.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="gallery-overlay bg-[var(--color-bg-dark)]/80">
                <div>
                  <div className="text-[var(--color-gold)]" aria-label={item.title}>{item.icon}</div>
                  <figcaption className="mt-2 font-[family-name:var(--font-cormorant)] italic text-3xl font-semibold text-white">
                    {item.title}
                  </figcaption>
                  <p className="text-sm font-semibold text-[var(--color-text-light)]/80">{item.subtitle}</p>
                </div>
              </div>
              <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-1 bg-gradient-to-t from-[var(--color-bg-dark)]/90 to-transparent px-5 py-5 pointer-events-none">
                <div className="text-white mb-2" aria-label={item.title}>{item.icon}</div>
                <p className="font-[family-name:var(--font-cormorant)] text-2xl font-semibold text-white leading-tight">{item.title}</p>
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-gold)]">{item.subtitle}</p>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── 8. Contact ───────────────────────────────────────── */

function ContactSection() {
  return (
    <section id="kontakt" className="relative overflow-hidden bg-[var(--color-bg-warm)] py-20 sm:py-24">
      <div className="pointer-events-none absolute bottom-0 left-0 h-96 w-96 -translate-x-1/3 translate-y-1/3 rounded-full bg-[var(--color-primary)]/6 blur-3xl" />
      <div className="pointer-events-none absolute inset-x-0 top-0 flex h-1 items-center overflow-hidden">
        <div
          className="h-px w-full"
          style={{
            background:
              "repeating-linear-gradient(90deg, transparent 0, transparent 6px, rgba(26,79,42,0.2) 6px, rgba(26,79,42,0.2) 8px)",
          }}
        />
      </div>

      <div className={`${shell} relative`}>
        <div className="mb-10 flex items-center gap-4">
          <div className="h-px flex-1 bg-[var(--color-border-light)]" />
          <span className="font-[family-name:var(--font-cormorant)] text-lg italic font-semibold tracking-widest text-[var(--color-primary)]">✦ REZERWACJA ✦</span>
          <div className="h-px flex-1 bg-[var(--color-border-light)]" />
        </div>

        <SectionHeading
          eyebrow="Kontakt i rezerwacje"
          title="Twój stół w Gorlicach."
          description="Zarezerwuj miejsce wcześniej, szczególnie w weekendy. Odpowiadamy w mgnieniu oka, czekając na Twoją wizytę."
          centered
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <ContactForm />

          {/* Contact info + map + hours */}
          <aside className="space-y-5">
            <div className="rounded-[8px] border border-[var(--color-border-light)] bg-white p-6 shadow-[0_20px_60px_rgba(10,21,13,0.06)]">
              <h3 className="font-[family-name:var(--font-cormorant)] italic text-3xl font-semibold text-[var(--color-text-dark)]">
                Szybki kontakt
              </h3>
              <div className="mt-5 grid gap-3">
                <ContactLine label="E-mail" value={contact.email} />
                <ContactLine label="Adres" value={contact.address} />
                <ContactLine label="Facebook" value="Mała Italia" />
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={contact.phoneHref} className={primaryButton}>
                  Zadzwoń teraz
                </a>
              </div>
            </div>

            <div className="rounded-[8px] border border-[var(--color-border-light)] bg-white p-6 shadow-[0_20px_60px_rgba(10,21,13,0.06)]">
              <h3 className="font-[family-name:var(--font-cormorant)] italic text-3xl font-semibold text-[var(--color-text-dark)]">
                Lokalizacja i godziny
              </h3>
              <p className="mt-2 text-sm leading-6 text-[var(--color-text-mid)]">
                Ristorante Mała Italia · Gorlice
              </p>
              <MapEmbed />
              <a
                href={contact.directionsHref}
                target="_blank"
                rel="noreferrer"
                className={`${goldButton} border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)]/10 mt-4`}
              >
                Wyznacz trasę
              </a>

              <div className="mt-6 border-t border-[var(--color-border-light)] pt-5">
                <h4 className="text-xs font-bold uppercase tracking-widest text-[var(--color-primary)]">
                  Godziny otwarcia
                </h4>
                <dl className="mt-4 space-y-3">
                  {openingHours.map((row) => (
                    <div
                      key={row.day}
                      className="flex items-center justify-between gap-4 text-sm"
                    >
                      <dt className="font-bold text-[var(--color-text-dark)]">{row.day}</dt>
                      <dd className={`text-right font-semibold ${row.hours === "Zamknięte" ? "text-[var(--color-primary)]/80" : "text-[var(--color-text-mid)]"}`}>
                        {row.hours}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function ContactLine({ label, value }: Readonly<{ label: string; value: string }>) {
  return (
    <div className="rounded-[6px] border border-[var(--color-border-light)] bg-[var(--color-bg-card)] px-4 py-3">
      <p className="text-xs font-bold uppercase tracking-wide text-[var(--color-primary)]">
        {label}
      </p>
      <p className="mt-1 break-words text-sm font-bold text-[var(--color-text-dark)]">
        {value}
      </p>
    </div>
  );
}

function MapEmbed() {
  return (
    <div className="relative mt-4 h-52 overflow-hidden rounded-[6px] border border-[var(--color-border-light)]">
      <iframe
        src={contact.mapsEmbedSrc}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Lokalizacja Mała Italia – Gorlice"
      />
    </div>
  );
}

/* ── 9. Why choose us ─────────────────────────────────── */

function WhySection() {
  return (
    <section className="relative overflow-hidden bg-[var(--color-bg-dark)] py-20 text-white sm:py-28">
      <div className="absolute inset-0 italian-grid opacity-35" />
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-gold)]/5 blur-3xl" />

      <div className={`${shell} relative`}>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-gold)]">
            ✦ Dlaczego Mała Italia ✦
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-cormorant)] text-5xl italic font-semibold leading-[0.95] text-white sm:text-6xl">
            Szanujemy Twoje podniebienie.
          </h2>
          <p className="mt-5 text-base leading-8 text-[var(--color-text-light)]/70">
            Włoska kuchnia to przede wszystkim jakość. Nie chodzimy na skróty. Nasze składniki są tak samo ważne, jak pasja do gotowania.
          </p>
        </div>

        {/* Feature items */}
        <div className="relative mt-16">
          <div
            className="absolute left-0 right-0 top-[1.75rem] hidden h-px lg:block"
            style={{
              background:
                "linear-gradient(to right, transparent 0%, rgba(200,169,110,0.35) 15%, rgba(200,169,110,0.35) 85%, transparent 100%)",
            }}
            aria-hidden="true"
          />

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((item, index) => (
              <div key={item.title} className="group relative">
                <div className="relative mb-8 hidden h-14 items-start lg:flex">
                  <div className="relative h-3.5 w-3.5 rounded-full border-2 border-[var(--color-gold)] bg-[var(--color-bg-dark)] shadow-[0_0_16px_rgba(200,169,110,0.4)] transition-all duration-300 group-hover:bg-[var(--color-gold)]" />
                </div>

                <span
                  className="pointer-events-none absolute right-0 top-0 select-none font-[family-name:var(--font-cormorant)] font-bold italic leading-none text-white/[0.03] lg:-top-2"
                  style={{ fontSize: "clamp(5rem, 10vw, 9rem)" }}
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="relative">
                  <span className="font-sans text-sm font-semibold tracking-widest text-[var(--color-gold)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-[family-name:var(--font-cormorant)] text-3xl font-semibold leading-tight text-white">
                    {item.title}
                  </h3>
                  <div className="mt-3 h-px w-8 bg-[var(--color-gold)]/50 transition-all duration-500 group-hover:w-16 group-hover:bg-[var(--color-gold)]" />
                  <p className="mt-4 text-sm leading-7 text-[var(--color-text-light)]/60">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex justify-center">
          <a href="#kontakt" className={primaryButton}>
            Zarezerwuj swój stół
          </a>
        </div>
      </div>
    </section>
  );
}

/* ── 10. Footer ───────────────────────────────────────── */

function Footer() {
  return (
    <footer className="bg-[#050A07] py-14 text-white">
      <div className={shell}>
        <div className="grid gap-x-8 gap-y-10 text-center sm:grid-cols-2 sm:text-left lg:grid-cols-[1.4fr_0.7fr_0.7fr_0.85fr]">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex justify-center sm:justify-start">
              {/* Inline logo */}
              <Image
                src="/logo.png"
                alt="Mała Italia Logo"
                width={167}
                height={94}
                className="h-14 w-auto object-contain sm:h-16"
              />
            </div>
            <p className="mx-auto mt-5 max-w-sm leading-7 text-[var(--color-text-light)]/60 sm:mx-0">
              Autentyczna włoska kuchnia w centrum Gorlic. Ręcznie wyrabiana pizza, makarony, wspaniałe wino i domowe tiramisu. Dołącz do miłośników La Dolce Vita.
            </p>
            <div className="mt-5 flex justify-center sm:justify-start">
              <a
                href={contact.googleReviewsHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-[6px] border border-white/8 bg-white/4 px-3 py-2 transition hover:bg-white/8"
              >
                <GoogleIcon className="h-4 w-4" />
                <div className="flex gap-0.5 text-[#FBBC05]">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <StarIcon key={i} className="h-3 w-3" />
                  ))}
                </div>
                <span className="text-xs font-bold text-white">4.8</span>
                <span className="text-xs text-white/50">· Zaufanie gości z Google</span>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-[var(--color-gold)]">
              Nawigacja
            </h2>
            <ul className="mt-4 space-y-2.5">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm font-semibold text-[var(--color-text-light)]/60 transition hover:text-[var(--color-gold)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-[var(--color-gold)]">
              Kontakt
            </h2>
            <ul className="mt-4 space-y-3 text-sm font-semibold">
              <li>
                <a
                  href={contact.phoneHref}
                  className="text-[var(--color-text-light)]/60 transition hover:text-white"
                >
                  {contact.phoneLabel}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="break-all text-[var(--color-text-light)]/60 transition hover:text-white"
                >
                  {contact.email}
                </a>
              </li>
              <li className="text-[var(--color-text-light)]/60">
                {contact.address}
              </li>
            </ul>
            <div className="mt-5 border-t border-white/10 pt-5">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--color-gold)]">
                Godziny
              </h3>
              <p className="mt-2 text-xs leading-5 text-[var(--color-text-light)]/50">
                Śr–Nd: 12:00–22:00
              </p>
              <p className="text-xs leading-5 text-[var(--color-primary)]/80">
                Pon–Wt: Zamknięte
              </p>
            </div>
          </div>

          {/* Social */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-[var(--color-gold)]">
              Znajdź nas
            </h2>
            <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
              {[
                { label: "Facebook", href: contact.facebookHref },
                { label: "Google", href: contact.googleReviewsHref },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-[6px] border border-white/10 px-3 py-2 text-sm font-bold text-[var(--color-text-light)]/70 transition hover:bg-white/6 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="mt-6 border-t border-white/10 pt-5">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--color-gold)]">
                Signature Menu
              </h3>
              <p className="mt-2 text-xs leading-5 text-[var(--color-text-light)]/50">
                Pizza Margherita, Tagliatelle al Ragù, Tiramisù, Wina toskańskie.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center gap-4 border-t border-white/10 pt-7 sm:flex-row sm:justify-between">
          <p className="text-center text-xs text-[var(--color-text-light)]/40 sm:text-left">
            © {new Date().getFullYear()} Mała Italia · Gorlice, Polska
          </p>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs font-semibold text-[var(--color-text-light)]/40 sm:justify-end">
            <a href="#kontakt" className="transition hover:text-white">Polityka prywatności</a>
            <a href="#kontakt" className="transition hover:text-white">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
