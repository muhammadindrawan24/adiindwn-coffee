"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { CoffeeImage } from "./CoffeeImage";
import { Kicker } from "./ui";
import { Reveal } from "./Reveal";
import type { ImageKey } from "@/lib/image-data";

type Stage = {
  no: string;
  tag: string;
  title: string;
  body: string;
  meta: { k: string; v: string }[];
  image: ImageKey;
  alt: string;
};

const stages: Stage[] = [
  {
    no: "01",
    tag: "Tahap 01 — Seleksi",
    title: "Single Origin Selection",
    body: "Kami menyusuri dataran tinggi Nusantara—Gayo, Toraja, Kintamani—untuk memilih lot dengan karakter paling jujur dan jejak petani yang jelas.",
    meta: [
      { k: "Elevasi", v: "1.400 mdpl" },
      { k: "Proses", v: "Washed" },
      { k: "Skor", v: "86+" },
    ],
    image: "craft-green",
    alt: "Biji kopi hijau single origin Nusantara di atas permukaan gelap",
  },
  {
    no: "02",
    tag: "Tahap 02 — Sangrai",
    title: "Artisanal Roasting",
    body: "Sangrai small-batch 8 kg dengan profil yang dicatat per detik. Tidak ada jalan pintas—hanya api, waktu, dan kesabaran.",
    meta: [
      { k: "Batch", v: "8 kg" },
      { k: "Durasi", v: "11–14 mnt" },
      { k: "Suhu", v: "198°C" },
    ],
    image: "craft-roast",
    alt: "Biji kopi yang berputar di dalam mesin sangrai roastery",
  },
  {
    no: "03",
    tag: "Tahap 03 — Seduh",
    title: "Precision Brewing",
    body: "Dari V60 hingga espresso, setiap parameter diukur dan setiap cangkir dicicipi. Manisnya pas, aftertaste-nya bersih.",
    meta: [
      { k: "Rasio", v: "1:16" },
      { k: "Waktu", v: "2:45" },
      { k: "TDS", v: "1.38%" },
    ],
    image: "craft-brew",
    alt: "Kopi diseduh manual dengan metode pour over hingga jernih",
  },
];

const textMotion = [
  {
    opacityInput: [0, 0.24, 0.36],
    opacityOutput: [1, 1, 0],
    yInput: [0, 0.4],
    yOutput: [0, -70],
  },
  {
    opacityInput: [0.24, 0.36, 0.62, 0.72],
    opacityOutput: [0, 1, 1, 0],
    yInput: [0.24, 0.36, 0.72],
    yOutput: [70, 0, -70],
  },
  {
    opacityInput: [0.6, 0.72, 1],
    opacityOutput: [0, 1, 1],
    yInput: [0.6, 0.72],
    yOutput: [70, 0],
  },
];

const imageMotion = [
  {
    opacityInput: [0, 0.24, 0.36],
    opacityOutput: [1, 1, 0],
    scaleInput: [0, 0.4],
    scaleOutput: [1.05, 1.18],
    rotateInput: [0, 0.4],
    rotateOutput: [0, 1.4],
  },
  {
    opacityInput: [0.24, 0.36, 0.62, 0.72],
    opacityOutput: [0, 1, 1, 0],
    scaleInput: [0.24, 0.72],
    scaleOutput: [1.05, 1.18],
    rotateInput: [0.24, 0.72],
    rotateOutput: [-1, 0.6],
  },
  {
    opacityInput: [0.6, 0.72, 1],
    opacityOutput: [0, 1, 1],
    scaleInput: [0.6, 1],
    scaleOutput: [1.05, 1.18],
    rotateInput: [0.6, 1],
    rotateOutput: [1.4, 0],
  },
];

function StageCopy({
  stage,
  index,
  progress,
}: {
  stage: Stage;
  index: number;
  progress: MotionValue<number>;
}) {
  const config = textMotion[index];
  const opacity = useTransform(
    progress,
    config.opacityInput,
    config.opacityOutput
  );
  const y = useTransform(progress, config.yInput, config.yOutput);

  return (
    <motion.div
      style={{ opacity, y }}
      className="absolute inset-0 flex flex-col"
    >
      <span className="text-[10px] uppercase tracking-[0.3em] text-gold">
        {stage.tag}
      </span>
      <h3 className="mt-4 font-display text-3xl leading-tight text-cream xl:text-[2.35rem]">
        {stage.title}
      </h3>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/55">
        {stage.body}
      </p>
      <dl className="mt-auto grid grid-cols-3 gap-3 border-t border-white/10 pt-5">
        {stage.meta.map((item) => (
          <div key={item.k}>
            <dt className="text-[8px] uppercase tracking-[0.2em] text-sand/60">
              {item.k}
            </dt>
            <dd className="mt-1 font-display text-base text-cream/85">
              {item.v}
            </dd>
          </div>
        ))}
      </dl>
    </motion.div>
  );
}

function StageVisual({
  stage,
  index,
  progress,
}: {
  stage: Stage;
  index: number;
  progress: MotionValue<number>;
}) {
  const config = imageMotion[index];
  const opacity = useTransform(
    progress,
    config.opacityInput,
    config.opacityOutput
  );
  const scale = useTransform(
    progress,
    config.scaleInput,
    config.scaleOutput
  );
  const rotate = useTransform(
    progress,
    config.rotateInput,
    config.rotateOutput
  );

  return (
    <motion.div style={{ opacity }} className="absolute inset-0">
      <motion.div style={{ scale, rotate }} className="absolute inset-0">
        <CoffeeImage
          name={stage.image}
          alt={stage.alt}
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="h-full w-full"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/5 to-espresso/20" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 sm:p-8">
        <div>
          <p className="text-[9px] uppercase tracking-[0.32em] text-gold">
            {stage.tag}
          </p>
          <p className="mt-2 font-display text-2xl text-cream">
            {stage.title}
          </p>
        </div>
        <span className="font-display text-5xl text-cream/15">{stage.no}</span>
      </div>
    </motion.div>
  );
}

function ProgressRail({ progress }: { progress: MotionValue<number> }) {
  const scaleX = useTransform(progress, [0, 1], [0, 1]);

  return (
    <div className="mt-8">
      <div className="relative h-px w-full overflow-hidden bg-white/10">
        <motion.div
          style={{ scaleX }}
          className="absolute inset-0 origin-left bg-gradient-to-r from-gold to-terracotta"
        />
      </div>
      <div className="mt-3 flex justify-between text-[8px] uppercase tracking-[0.24em] text-sand/50">
        <span>Sense</span>
        <span>Roast</span>
        <span>Brew</span>
      </div>
    </div>
  );
}

function DesktopCraft() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <div ref={ref} className="relative hidden h-[340vh] lg:block">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-[1500px] grid-cols-12 items-center gap-12 px-12 xl:gap-16">
          <div className="col-span-5">
            <Kicker>The Craft</Kicker>
            <h2 className="mt-6 font-display text-[clamp(2.5rem,4.4vw,4.5rem)] leading-[0.95] text-cream">
              Crafted
              <br />
              <span className="gold-text">by hand.</span>
            </h2>

            <div className="relative mt-10 h-[340px]">
              {stages.map((stage, index) => (
                <StageCopy
                  key={stage.no}
                  stage={stage}
                  index={index}
                  progress={scrollYProgress}
                />
              ))}
            </div>

            <ProgressRail progress={scrollYProgress} />
          </div>

          <div className="col-span-7">
            <div className="relative h-[74vh] max-h-[760px] min-h-[520px] overflow-hidden rounded-[2rem] border border-white/10 bg-charcoal edge-glow">
              {stages.map((stage, index) => (
                <StageVisual
                  key={stage.no}
                  stage={stage}
                  index={index}
                  progress={scrollYProgress}
                />
              ))}

              <div className="pointer-events-none absolute left-7 top-7 flex items-center gap-3 rounded-full border border-white/15 bg-espresso/40 px-4 py-2 backdrop-blur-md">
                <span className="h-1 w-1 rounded-full bg-gold" />
                <span className="text-[9px] uppercase tracking-[0.28em] text-cream/70">
                  Live roast sequence
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileCraft() {
  return (
    <div className="lg:hidden">
      <div className="px-5 pb-14 pt-24 sm:px-8">
        <Kicker>The Craft</Kicker>
        <h2 className="mt-6 font-display text-5xl leading-[0.95] text-cream sm:text-6xl">
          Crafted
          <br />
          <span className="gold-text">by hand.</span>
        </h2>
        <p className="mt-6 max-w-md text-sm leading-relaxed text-cream/55">
          Tiga tahap, satu obsesi: menghadirkan kopi Nusantara pada titik
          terbaiknya.
        </p>
      </div>

      <div className="space-y-16 px-5 pb-24 sm:px-8">
        {stages.map((stage, index) => (
          <Reveal key={stage.no} delay={index * 0.05}>
            <article>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] border border-white/10">
                <CoffeeImage
                  name={stage.image}
                  alt={stage.alt}
                  sizes="(min-width: 640px) 80vw, 100vw"
                  className="h-full w-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                  <p className="text-[9px] uppercase tracking-[0.3em] text-gold">
                    {stage.tag}
                  </p>
                  <span className="font-display text-4xl text-cream/20">
                    {stage.no}
                  </span>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="font-display text-2xl text-cream">
                  {stage.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-cream/55">
                  {stage.body}
                </p>
                <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-white/10 pt-5">
                  {stage.meta.map((item) => (
                    <div key={item.k}>
                      <dt className="text-[8px] uppercase tracking-[0.2em] text-sand/60">
                        {item.k}
                      </dt>
                      <dd className="mt-1 font-display text-base text-cream/85">
                        {item.v}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export function Craft() {
  return (
    <section id="craft" className="relative bg-espresso">
      <DesktopCraft />
      <MobileCraft />
    </section>
  );
}
