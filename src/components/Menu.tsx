"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CoffeeImage } from "./CoffeeImage";
import { Kicker } from "./ui";
import { EASE } from "@/lib/motion";
import {
  formatRupiah,
  menuCategories,
  menuItems,
  type MenuCategory,
} from "@/lib/menu";

export function Menu() {
  const [category, setCategory] = useState<MenuCategory>(menuCategories[0]);
  const [activeId, setActiveId] = useState(menuItems[0].id);

  const visible = useMemo(
    () => menuItems.filter((item) => item.category === category),
    [category]
  );

  const active = visible.find((item) => item.id === activeId) ?? visible[0];

  function selectCategory(next: MenuCategory) {
    setCategory(next);
    const first = menuItems.find((item) => item.category === next);
    if (first) setActiveId(first.id);
  }

  return (
    <section
      id="menu"
      className="relative overflow-hidden border-y border-white/5 bg-charcoal py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute -right-40 top-0 h-[34rem] w-[34rem] rounded-full bg-gold/[0.06] blur-[130px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-terracotta/[0.06] blur-[120px]" />

      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Kicker>The Experience</Kicker>
            <h2 className="mt-6 max-w-3xl text-balance font-display text-[clamp(2.4rem,5vw,4.6rem)] leading-[0.98] text-cream">
              Diseduh dengan niat,
              <br />
              <span className="gold-text">disajikan dengan cerita.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-md text-sm leading-relaxed text-cream/55">
              Menu kami mengikuti musim panen dan karakter lot terbaru. Tanyakan
              barista untuk single origin yang sedang istimewa hari ini.
            </p>
            <p className="mt-4 text-[9px] uppercase tracking-[0.26em] text-sand/40">
              {menuItems.length} sajian · 4 kategori · dibuat segar setiap hari
            </p>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Kategori menu"
          className="mt-12 flex flex-wrap gap-2 border-y border-white/8 py-4"
        >
          {menuCategories.map((item) => {
            const selected = item === category;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => selectCategory(item)}
                className={`rounded-full border px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.16em] transition-all duration-300 ${
                  selected
                    ? "border-gold bg-gold text-espresso"
                    : "border-white/12 text-cream/50 hover:border-white/30 hover:text-cream"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.08fr_0.92fr]">
          <div>
            <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.24em] text-sand/40">
              <span>{visible.length} sajian</span>
              <span className="hidden sm:inline">Sentuh atau hover untuk pratinjau</span>
            </div>

            <div className="mt-5 border-t border-white/10">
              <AnimatePresence mode="popLayout" initial={false}>
                {visible.map((item, index) => {
                  const isActive = item.id === active.id;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      layout
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{
                        duration: 0.35,
                        ease: EASE,
                        delay: index * 0.025,
                      }}
                      onMouseEnter={() => setActiveId(item.id)}
                      onFocus={() => setActiveId(item.id)}
                      onClick={() => setActiveId(item.id)}
                      aria-pressed={isActive}
                      className="group flex w-full items-start justify-between gap-5 border-b border-white/10 py-6 text-left"
                    >
                      <div className="flex gap-5">
                        <span
                          className={`mt-1.5 text-[9px] tracking-[0.2em] transition-colors ${
                            isActive ? "text-gold" : "text-sand/35"
                          }`}
                        >
                          0{index + 1}
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span
                              className={`font-display text-xl transition-colors duration-300 sm:text-2xl ${
                                isActive ? "text-cream" : "text-cream/65"
                              }`}
                            >
                              {item.name}
                            </span>
                            {item.badge && (
                              <span className="rounded-full border border-gold/30 px-2.5 py-0.5 text-[8px] uppercase tracking-[0.16em] text-gold/80">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <p className="mt-1.5 text-[10px] uppercase tracking-[0.14em] text-sand/45">
                            {item.detail}
                          </p>
                          <p
                            className={`mt-2 text-[12px] transition-colors duration-300 ${
                              isActive ? "text-cream/55" : "text-cream/30"
                            }`}
                          >
                            {item.notes}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-3 pt-1.5">
                        <span
                          className={`text-[12px] tabular-nums transition-colors ${
                            isActive ? "text-gold" : "text-cream/45"
                          }`}
                        >
                          {formatRupiah(item.price)}
                        </span>
                        <ArrowUpRight
                          className={`h-4 w-4 transition-all duration-300 ${
                            isActive
                              ? "translate-x-0 text-gold opacity-100"
                              : "-translate-x-1 text-cream/30 opacity-0 group-hover:opacity-100"
                          }`}
                        />
                      </div>
                    </motion.button>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="sticky top-28">
              <div className="relative h-[600px] overflow-hidden rounded-[1.75rem] border border-white/10 bg-espresso edge-glow">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.7, ease: EASE }}
                    className="absolute inset-0"
                  >
                    <CoffeeImage
                      name={active.image}
                      alt={`${active.name} — ${active.notes}`}
                      sizes="(min-width: 1024px) 40vw, 100vw"
                      className="h-full w-full"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/35 to-transparent" />

                    <div className="absolute inset-x-0 bottom-0 p-8">
                      <span className="text-[9px] uppercase tracking-[0.3em] text-gold">
                        {active.category}
                      </span>
                      <h3 className="mt-3 font-display text-3xl text-cream">
                        {active.name}
                      </h3>
                      <p className="mt-1.5 text-[10px] uppercase tracking-[0.16em] text-sand/60">
                        {active.detail}
                      </p>
                      <div className="mt-6 flex items-end justify-between gap-4 border-t border-white/15 pt-5">
                        <p className="max-w-[60%] text-[12px] leading-relaxed text-cream/60">
                          {active.notes}
                        </p>
                        <span className="font-display text-2xl text-gold">
                          {formatRupiah(active.price)}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="pointer-events-none absolute left-6 top-6 rounded-full border border-white/15 bg-espresso/40 px-3 py-1.5 text-[8px] uppercase tracking-[0.24em] text-cream/60 backdrop-blur-md">
                  Tasting preview
                </div>
              </div>

              <p className="mt-4 text-center text-[9px] uppercase tracking-[0.24em] text-sand/35">
                Harga sudah termasuk pajak · Dine-in & takeaway
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:hidden">
          {visible.map((item) => (
            <article
              key={item.id}
              className="overflow-hidden rounded-2xl border border-white/10 bg-espresso/60"
            >
              <div className="relative aspect-[4/3]">
                <CoffeeImage
                  name={item.image}
                  alt={`${item.name} — ${item.notes}`}
                  sizes="(min-width: 640px) 45vw, 100vw"
                  className="h-full w-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-transparent to-transparent" />
                <span className="absolute right-4 top-4 rounded-full border border-white/20 bg-espresso/60 px-3 py-1 text-[9px] font-medium tracking-[0.08em] text-gold backdrop-blur-md">
                  {formatRupiah(item.price)}
                </span>
                {item.badge && (
                  <span className="absolute left-4 top-4 rounded-full border border-gold/30 bg-espresso/60 px-2.5 py-1 text-[8px] uppercase tracking-[0.14em] text-gold/90 backdrop-blur-md">
                    {item.badge}
                  </span>
                )}
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl text-cream">{item.name}</h3>
                <p className="mt-1 text-[9px] uppercase tracking-[0.16em] text-sand/50">
                  {item.detail}
                </p>
                <p className="mt-3 text-[12px] leading-relaxed text-cream/50">
                  {item.notes}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
