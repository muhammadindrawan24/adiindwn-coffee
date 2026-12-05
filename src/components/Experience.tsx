"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight, Quote, Star } from "lucide-react";
import { CoffeeImage } from "./CoffeeImage";
import { Kicker } from "./ui";
import { Reveal } from "./Reveal";
import { EASE } from "@/lib/motion";

function Counter({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const controls = animate(0, value, {
      duration: reduce ? 0.01 : 1.8,
      ease: EASE,
      onUpdate: (latest) => setDisplay(latest),
    });

    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref}>
      {Math.round(display)}
      {suffix}
    </span>
  );
}

export function Experience() {
  return (
    <section id="roastery" className="relative bg-espresso py-24 sm:py-32">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Kicker>The Roastery</Kicker>
            <h2 className="mt-6 max-w-3xl text-balance font-display text-[clamp(2.4rem,5vw,4.6rem)] leading-[0.98] text-cream">
              Ruang untuk melambat,
              <br />
              <span className="gold-text">menyeruput, dan tinggal.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-md text-sm leading-relaxed text-cream/55">
              Di balik pintu kayu, suara grinder dan aroma sangrai baru
              menyambut. Kami merancang ruang ini agar setiap kunjungan terasa
              seperti jeda yang layak.
            </p>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 md:auto-rows-[210px] md:grid-cols-12">
          <Reveal className="md:col-span-7 md:row-span-2">
            <div className="group relative h-[320px] overflow-hidden rounded-3xl border border-white/10 md:h-full">
              <CoffeeImage
                name="interior-1"
                alt="Interior roastery Adiindwn Coffee dengan pencahayaan hangat dan furnitur kayu"
                sizes="(min-width: 768px) 58vw, 100vw"
                className="h-full w-full"
                imageClassName="transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
                <div>
                  <p className="text-[9px] uppercase tracking-[0.3em] text-gold">
                    The Roastery Room
                  </p>
                  <p className="mt-2 max-w-sm font-display text-2xl leading-snug text-cream">
                    Cahaya temaram, aroma kayu, denting cangkir.
                  </p>
                </div>
                <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 text-cream/70 transition-colors group-hover:border-gold/60 group-hover:text-gold sm:flex">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal
            delay={0.08}
            className="md:col-span-5 md:row-span-2"
          >
            <div className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-charcoal/70 p-7 sm:p-8">
              <div className="flex items-center justify-between">
                <Kicker>By the numbers</Kicker>
                <span className="rounded-full border border-gold/25 px-3 py-1 text-[8px] uppercase tracking-[0.2em] text-gold/70">
                  Est. 2019
                </span>
              </div>

              <div className="mt-8 space-y-1">
                {[
                  { value: 100, suffix: "%", label: "Arabika pilihan" },
                  { value: 8, suffix: " kg", label: "Small-batch roasting" },
                  { value: 12, suffix: "+", label: "Single origin / tahun" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-baseline justify-between gap-4 border-t border-white/10 py-4 first:border-t-0"
                  >
                    <span className="font-display text-4xl text-cream">
                      <Counter value={stat.value} suffix={stat.suffix} />
                    </span>
                    <span className="max-w-[9rem] text-right text-[9px] uppercase leading-relaxed tracking-[0.2em] text-sand/50">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.05} className="md:col-span-4 md:row-span-2">
            <div className="group relative h-[320px] overflow-hidden rounded-3xl border border-white/10 md:h-full">
              <CoffeeImage
                name="barista"
                alt="Barista Adiindwn Coffee menyiapkan espresso di balik bar"
                sizes="(min-width: 768px) 33vw, 100vw"
                className="h-full w-full"
                imageClassName="transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-[9px] uppercase tracking-[0.3em] text-gold">
                  Behind the bar
                </p>
                <p className="mt-2 font-display text-xl leading-snug text-cream">
                  Diseduh oleh tangan yang terlatih.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal
            delay={0.1}
            className="md:col-span-5 md:row-span-2"
          >
            <div className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-gold/[0.045] p-7 sm:p-8">
              <div className="flex items-start justify-between">
                <Quote className="h-8 w-8 text-gold/35" strokeWidth={1.2} />
                <div className="flex gap-0.5" aria-label="Rating 5 dari 5">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      className="h-3 w-3 fill-gold text-gold"
                      strokeWidth={0}
                    />
                  ))}
                </div>
              </div>

              <blockquote className="mt-6">
                <p className="font-display text-xl leading-relaxed text-cream/90 sm:text-[1.4rem]">
                  “Kopinya tidak hanya enak—ia punya karakter. Tempatnya membuat
                  saya ingin kembali sebelum saya keluar.”
                </p>
                <footer className="mt-6 flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/30 font-display text-sm text-gold">
                    N
                  </span>
                  <div>
                    <p className="text-[11px] font-medium text-cream/80">
                      Nadia Pramesti
                    </p>
                    <p className="text-[8px] uppercase tracking-[0.2em] text-sand/45">
                      Regular · Jakarta Selatan
                    </p>
                  </div>
                </footer>
              </blockquote>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="md:col-span-3 md:row-span-2">
            <div className="group relative h-[320px] overflow-hidden rounded-3xl border border-white/10 md:h-full">
              <CoffeeImage
                name="interior-2"
                alt="Interior kedai kopi rustic dengan bar kayu dan pencahayaan hangat"
                sizes="(min-width: 768px) 25vw, 100vw"
                className="h-full w-full"
                imageClassName="transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-[8px] uppercase tracking-[0.28em] text-gold">
                  Slow mornings
                </p>
                <p className="mt-1.5 font-display text-base leading-snug text-cream/85">
                  Sudut favorit untuk membaca.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-6 text-[9px] uppercase tracking-[0.22em] text-sand/40"
        >
          <span>Cupping session setiap Selasa · 16.00</span>
          <span>Kapasitas 42 kursi · Wi-Fi &amp; workspace friendly</span>
        </motion.div>
      </div>
    </section>
  );
}
