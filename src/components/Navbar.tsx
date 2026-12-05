"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { ArrowUpRight, Coffee, Menu, X } from "lucide-react";
import { EASE } from "@/lib/motion";

const links = [
  { label: "The Craft", href: "#craft" },
  { label: "Menu", href: "#menu" },
  { label: "Roastery", href: "#roastery" },
  { label: "Visit Us", href: "#visit" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();

  useMotionValueEvent(scrollY, "change", (value) => {
    setScrolled(value > 28);
  });

  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500 ${
          scrolled || open
            ? "border-white/5 bg-espresso/80 backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1500px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a
            href="#top"
            onClick={() => setOpen(false)}
            className="group flex items-center gap-3"
            aria-label="Adiindwn Coffee — kembali ke atas"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors duration-300 group-hover:border-gold group-hover:bg-gold/10">
              <Coffee className="h-4 w-4" strokeWidth={1.5} />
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

          <nav className="hidden items-center gap-9 md:flex" aria-label="Navigasi utama">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative text-[10px] font-medium uppercase tracking-[0.26em] text-cream/60 transition-colors duration-300 hover:text-cream"
              >
                {link.label}
                <span className="absolute -bottom-2 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#visit"
              className="group hidden items-center gap-2 rounded-full border border-gold/40 px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-gold transition-colors duration-300 hover:bg-gold hover:text-espresso md:inline-flex"
            >
              Reservasi
              <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? "Tutup menu navigasi" : "Buka menu navigasi"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-cream transition-colors hover:border-gold/60 md:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <motion.div
          aria-hidden
          style={{ scaleX: scrollYProgress }}
          className="absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-gold/0 via-gold to-terracotta"
        />
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 bg-espresso/95 backdrop-blur-2xl md:hidden"
          >
            <div className="flex h-full flex-col justify-between px-6 pb-10 pt-28">
              <nav className="flex flex-col" aria-label="Navigasi seluler">
                {links.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.08 * index + 0.08,
                      ease: EASE,
                    }}
                    className="flex items-baseline gap-4 border-b border-white/10 py-5"
                  >
                    <span className="text-[9px] tracking-[0.3em] text-gold">
                      0{index + 1}
                    </span>
                    <span className="font-display text-4xl font-medium text-cream">
                      {link.label}
                    </span>
                  </motion.a>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45, duration: 0.6 }}
                className="space-y-6"
              >
                <div className="text-[10px] uppercase leading-relaxed tracking-[0.24em] text-sand">
                  Jl. Senopati No. 88, Kebayoran Baru
                  <br />
                  Jakarta Selatan · Indonesia
                </div>
                <a
                  href="https://wa.me/6281234567890?text=Halo%20Adiindwn%20Coffee%2C%20saya%20ingin%20reservasi%20meja."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-gold px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-espresso"
                >
                  Reservasi via WhatsApp
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
