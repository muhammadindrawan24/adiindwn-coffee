"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { CoffeeImage } from "./CoffeeImage";
import { EASE } from "@/lib/motion";
import { buttonStyles } from "./ui";

const embers = [
  { left: "13%", bottom: "18%", delay: 0.2, duration: 10, size: 3, x: 24 },
  { left: "22%", bottom: "8%", delay: 3.1, duration: 12, size: 2, x: -18 },
  { left: "33%", bottom: "23%", delay: 1.4, duration: 9, size: 2, x: 30 },
  { left: "47%", bottom: "12%", delay: 4.2, duration: 13, size: 3, x: -26 },
  { left: "56%", bottom: "27%", delay: 2.2, duration: 11, size: 2, x: 18 },
  { left: "66%", bottom: "10%", delay: 5.4, duration: 10, size: 3, x: -22 },
  { left: "74%", bottom: "21%", delay: 0.8, duration: 12, size: 2, x: 28 },
  { left: "85%", bottom: "14%", delay: 3.6, duration: 9, size: 2, x: -16 },
  { left: "41%", bottom: "6%", delay: 6.1, duration: 14, size: 2, x: 20 },
  { left: "91%", bottom: "25%", delay: 1.9, duration: 11, size: 3, x: -24 },
];

const titleContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.4 },
  },
};

const wordVariant: Variants = {
  hidden: { y: "118%", rotate: 4, opacity: 0 },
  show: {
    y: "0%",
    rotate: 0,
    opacity: 1,
    transition: { duration: 1.1, ease: EASE },
  },
};

function Word({ children, gold = false }: { children: string; gold?: boolean }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
      <motion.span
        variants={wordVariant}
        className={`inline-block ${gold ? "gold-text" : ""}`}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.2]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex h-[100svh] min-h-[680px] w-full items-stretch overflow-hidden"
    >
      <motion.div
        style={reduce ? undefined : { y: bgY, scale: bgScale }}
        className="absolute inset-0"
      >
        <CoffeeImage
          name="hero"
          alt="Biji kopi yang sedang disangrai di dalam mesin roastery dengan pencahayaan temaram"
          priority
          sizes="100vw"
          className="h-full w-full"
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-espresso/80 via-espresso/30 to-espresso" />
      <div className="absolute inset-0 bg-[radial-gradient(120%_85%_at_50%_15%,transparent_25%,#0f0d0c_100%)] opacity-80" />
      <div className="absolute -right-40 top-1/4 h-[32rem] w-[32rem] rounded-full bg-gold/10 blur-[130px]" />
      <div className="absolute -left-32 bottom-0 h-[24rem] w-[24rem] rounded-full bg-terracotta/10 blur-[110px]" />

      {!reduce &&
        embers.map((ember, index) => (
          <span
            key={index}
            aria-hidden
            className="ember absolute rounded-full bg-gold/70"
            style={
              {
                left: ember.left,
                bottom: ember.bottom,
                width: ember.size,
                height: ember.size,
                "--ember-x": `${ember.x}px`,
                "--ember-duration": `${ember.duration}s`,
                "--ember-delay": `${ember.delay}s`,
              } as React.CSSProperties
            }
          />
        ))}

      <div className="pointer-events-none absolute left-6 top-1/2 hidden -translate-y-1/2 xl:block">
        <span className="text-[9px] uppercase tracking-[0.42em] text-cream/30 [writing-mode:vertical-rl]">
          Specialty Coffee — Jakarta — Est. 2019
        </span>
      </div>

      <motion.div
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative z-10 flex w-full px-5 sm:px-8 lg:px-12"
      >
        <div className="mx-auto flex w-full max-w-[1500px] flex-col">
          <div className="flex flex-1 flex-col items-center justify-center pt-24 text-center">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
              className="flex items-center gap-3 text-[9px] uppercase tracking-[0.38em] text-gold/90 sm:text-[10px]"
            >
              <span aria-hidden className="h-px w-6 bg-gold/50" />
              Adiindwn Coffee Roasters — Jakarta
              <span aria-hidden className="h-px w-6 bg-gold/50" />
            </motion.p>

            <motion.h1
              aria-label="Born from roast"
              variants={titleContainer}
              initial="hidden"
              animate="show"
              className="mt-6 font-display text-[clamp(2.9rem,10.5vw,10rem)] font-medium uppercase leading-[0.88] tracking-[-0.015em] text-cream"
            >
              <span className="block">
                <Word>BORN</Word> <Word>FROM</Word>
              </span>
              <span className="mt-1 block sm:mt-2">
                <Word gold>ROAST</Word>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.05, ease: EASE }}
              className="mt-7 max-w-xl text-pretty text-[13px] leading-relaxed text-cream/60 sm:text-[15px]"
            >
              Dari dataran tinggi Nusantara ke cangkir Anda. Setiap biji dipilih
              dengan teliti, disangrai dalam batch kecil, dan diseduh dengan
              presisi yang nyaris obsesif.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.2, ease: EASE }}
              className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
            >
              <a href="#menu" className={buttonStyles.solid}>
                Jelajahi Menu
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a href="#craft" className={buttonStyles.ghost}>
                Kisah Kami
              </a>
            </motion.div>
          </div>

          <div className="grid grid-cols-2 items-end gap-4 border-t border-white/10 py-6 text-[9px] uppercase tracking-[0.24em] text-cream/40 sm:grid-cols-3 sm:text-[10px]">
            <span>Jakarta, ID — 6°12′S 106°49′E</span>
            <span className="hidden justify-self-center sm:block">
              Open daily · 07.00 — 22.00
            </span>
            <a
              href="#craft"
              className="group flex items-center justify-self-end gap-3 text-cream/55 transition-colors hover:text-cream"
            >
              <span className="hidden sm:inline">Scroll to explore</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 transition-colors group-hover:border-gold/60">
                <motion.span
                  animate={reduce ? undefined : { y: [0, 4, 0] }}
                  transition={{
                    duration: 2.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </motion.span>
              </span>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
