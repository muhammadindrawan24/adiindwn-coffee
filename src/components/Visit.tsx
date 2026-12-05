"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { CoffeeImage } from "./CoffeeImage";
import { Kicker, buttonStyles } from "./ui";
import { Reveal } from "./Reveal";
import { EASE } from "@/lib/motion";

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Adiindwn+Coffee+Senopati+Jakarta";

const WHATSAPP_URL =
  "https://wa.me/6281234567890?text=Halo%20Adiindwn%20Coffee%2C%20saya%20ingin%20reservasi%20meja.";

const titleContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const titleWord: Variants = {
  hidden: { y: "115%", opacity: 0 },
  show: {
    y: "0%",
    opacity: 1,
    transition: { duration: 1, ease: EASE },
  },
};

function InstagramIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Visit() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  return (
    <section
      id="visit"
      ref={ref}
      className="relative overflow-hidden border-t border-white/8"
    >
      <motion.div
        style={reduce ? undefined : { y: bgY }}
        className="absolute inset-0 scale-110"
      >
        <CoffeeImage
          name="steam"
          alt="Uap hangat mengepul dari kopi yang baru diseduh di Adiindwn Coffee"
          sizes="100vw"
          className="h-full w-full"
          imageClassName="opacity-80"
        />
      </motion.div>

      <div className="absolute inset-0 bg-espresso/85" />
      <div className="absolute inset-0 bg-gradient-to-b from-espresso via-espresso/75 to-espresso" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-gold/[0.08] blur-[140px]" />

      <div className="relative mx-auto max-w-[1500px] px-5 pb-10 pt-28 sm:px-8 sm:pt-36 lg:px-12">
        <Reveal>
          <Kicker className="justify-center">Visit Us · Jakarta</Kicker>
        </Reveal>

        <motion.h2
          variants={titleContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mx-auto mt-6 flex max-w-6xl flex-wrap justify-center gap-x-[0.22em] gap-y-1 text-center font-display text-[clamp(2.5rem,7.5vw,7rem)] uppercase leading-[0.92] text-cream"
        >
          {"MADE TO BE REMEMBERED".split(" ").map((word, index) => (
            <span
              key={word}
              className="inline-block overflow-hidden pb-[0.1em] align-bottom"
            >
              <motion.span
                variants={titleWord}
                className={`inline-block ${index === 3 ? "gold-text" : ""}`}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </motion.h2>

        <Reveal delay={0.15}>
          <p className="mx-auto mt-6 max-w-xl text-center text-sm leading-relaxed text-cream/55">
            Meja Anda menanti. Datang untuk kopinya, tinggal untuk suasananya.
            Reservasi disarankan untuk akhir pekan dan grup lebih dari empat
            orang.
          </p>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-5xl gap-4 md:grid-cols-3">
          <Reveal delay={0.05}>
            <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-espresso/55 p-6 backdrop-blur-md">
              <MapPin className="h-4 w-4 text-gold" strokeWidth={1.5} />
              <p className="mt-5 text-[9px] uppercase tracking-[0.26em] text-sand/45">
                Alamat
              </p>
              <p className="mt-2 font-display text-lg leading-snug text-cream">
                Jl. Senopati No. 88
              </p>
              <p className="mt-1 text-[12px] leading-relaxed text-cream/50">
                Kebayoran Baru, Jakarta Selatan 12190
              </p>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[9px] uppercase tracking-[0.2em] text-gold/80 transition-colors hover:text-gold"
              >
                Buka di Google Maps
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-espresso/55 p-6 backdrop-blur-md">
              <Clock className="h-4 w-4 text-gold" strokeWidth={1.5} />
              <p className="mt-5 text-[9px] uppercase tracking-[0.26em] text-sand/45">
                Jam Buka
              </p>
              <p className="mt-2 font-display text-lg leading-snug text-cream">
                Senin — Jumat
                <br />
                07.00 — 22.00
              </p>
              <p className="mt-2 text-[12px] leading-relaxed text-cream/50">
                Sabtu — Minggu
                <br />
                08.00 — 23.00
              </p>
              <p className="mt-auto pt-5 text-[9px] uppercase tracking-[0.18em] text-sand/40">
                Kitchen closes 21.30
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-espresso/55 p-6 backdrop-blur-md">
              <Phone className="h-4 w-4 text-gold" strokeWidth={1.5} />
              <p className="mt-5 text-[9px] uppercase tracking-[0.26em] text-sand/45">
                Kontak
              </p>
              <a
                href="tel:+6281234567890"
                className="mt-2 font-display text-lg text-cream transition-colors hover:text-gold"
              >
                +62 812 3456 7890
              </a>
              <a
                href="mailto:halo@adiindwn.coffee"
                className="mt-1 inline-flex items-center gap-1.5 text-[12px] text-cream/50 transition-colors hover:text-cream"
              >
                <Mail className="h-3 w-3" />
                halo@adiindwn.coffee
              </a>
              <p className="mt-auto pt-5 text-[9px] uppercase tracking-[0.18em] text-sand/40">
                Walk-in welcome · Pet friendly
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles.solid}
            >
              Reservasi Meja
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles.outlineGold}
            >
              <MapPin className="h-3.5 w-3.5" />
              Petunjuk Arah
            </a>
          </div>
        </Reveal>

        <footer className="mt-20 border-t border-white/10 pt-8">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <a href="#top" className="group flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors group-hover:border-gold group-hover:bg-gold/10">
                <span className="font-display text-sm">A</span>
              </span>
              <span className="leading-none">
                <span className="block font-display text-[15px] tracking-[0.3em] text-cream">
                  ADIINDWN
                </span>
                <span className="mt-1 block text-[8px] uppercase tracking-[0.42em] text-sand">
                  Coffee Roasters
                </span>
              </span>
            </a>

            <nav className="flex flex-wrap gap-x-7 gap-y-3" aria-label="Navigasi footer">
              {[
                { label: "The Craft", href: "#craft" },
                { label: "Menu", href: "#menu" },
                { label: "Roastery", href: "#roastery" },
                { label: "Visit Us", href: "#visit" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-[9px] uppercase tracking-[0.24em] text-cream/45 transition-colors hover:text-cream"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Adiindwn Coffee"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-cream/60 transition-colors hover:border-gold/50 hover:text-gold"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href="mailto:halo@adiindwn.coffee"
                aria-label="Email Adiindwn Coffee"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-cream/60 transition-colors hover:border-gold/50 hover:text-gold"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/8 pt-6 text-[8px] uppercase tracking-[0.2em] text-sand/35 sm:flex-row sm:items-center">
            <p>© 2026 Adiindwn Coffee Roasters · Diroasting dengan sabar di Jakarta</p>
            <p className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-gold/60" />
              Crafted with coffee &amp; patience
            </p>
          </div>
        </footer>
      </div>
    </section>
  );
}
