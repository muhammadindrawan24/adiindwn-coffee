import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const SRC = "C:/Users/ASUS/AppData/Local/Temp/opencode/coffee-src";
const OUT = path.resolve("public/images");

const jobs = [
  { src: "03_roaster_color.jpg", out: "hero.webp", w: 2560, h: 1440, position: "centre" },
  { src: "02_roaster_beans.jpg", out: "craft-roast.webp", w: 1100, h: 1400 },
  { src: "08_beans_green5.jpg", out: "craft-green.webp", w: 1100, h: 1400 },
  { src: "12_chemex_cup.jpg", out: "craft-brew.webp", w: 1100, h: 1400 },
  { src: "14_espresso_cup.jpg", out: "menu-espresso.webp", w: 1000, h: 1250 },
  { src: "16_latte4.jpg", out: "menu-latte.webp", w: 1000, h: 1250 },
  { src: "10_pour_manual.jpg", out: "menu-v60.webp", w: 1000, h: 1250 },
  { src: "13_chemex_images.jpg", out: "menu-chemex.webp", w: 1000, h: 1250 },
  { src: "18_coldbrew_iced.jpg", out: "menu-coldbrew.webp", w: 1000, h: 1250 },
  { src: "20_iced_coffee.jpg", out: "menu-tonic.webp", w: 1000, h: 1250 },
  { src: "22_croissant_2018.jpg", out: "menu-croissant.webp", w: 1000, h: 1250 },
  { src: "23_croissant_fig.jpg", out: "menu-pain.webp", w: 1000, h: 1250 },
  { src: "21_croissant_cake.jpg", out: "menu-cookie.webp", w: 1000, h: 1250 },
  { src: "24_interior_vashon.jpg", out: "interior-1.webp", w: 1600, h: 1100 },
  { src: "26_interior_korat.jpg", out: "interior-2.webp", w: 1100, h: 1400 },
  { src: "27_interior_empty.jpg", out: "interior-3.webp", w: 1400, h: 1000 },
  { src: "05_barista_espresso.jpg", out: "barista.webp", w: 1100, h: 1400 },
  { src: "04_barista_steam.jpg", out: "steam.webp", w: 1600, h: 1000 },
  { src: "06_beans_surface.jpg", out: "beans-texture.webp", w: 1600, h: 1000 },
  { src: "29_cupping_demo.jpg", out: "cupping.webp", w: 1400, h: 1000 },
];

await fs.mkdir(OUT, { recursive: true });

const data = {};

for (const job of jobs) {
  const input = path.join(SRC, job.src);
  const output = path.join(OUT, job.out);
  const base = sharp(input).rotate().resize(job.w, job.h, {
    fit: "cover",
    position: job.position ?? "centre",
  });

  await base.clone().webp({ quality: 82, effort: 5 }).toFile(output);

  const blurBuf = await sharp(input)
    .rotate()
    .resize(job.w, job.h, { fit: "cover", position: job.position ?? "centre" })
    .resize(20, 20, { fit: "inside" })
    .webp({ quality: 35 })
    .toBuffer();

  const key = job.out.replace(".webp", "");
  data[key] = {
    src: `/images/${job.out}`,
    width: job.w,
    height: job.h,
    blur: `data:image/webp;base64,${blurBuf.toString("base64")}`,
  };
  console.log("ok", job.out);
}

const lines = [
  "export type ImageAsset = {",
  "  src: string;",
  "  width: number;",
  "  height: number;",
  "  blur: string;",
  "};",
  "",
  "export const images = {",
  ...Object.entries(data).map(
    ([key, v]) =>
      `  ${JSON.stringify(key)}: { src: ${JSON.stringify(v.src)}, width: ${v.width}, height: ${v.height}, blur: ${JSON.stringify(v.blur)} },`
  ),
  "} satisfies Record<string, ImageAsset>;",
  "",
  "export type ImageKey = keyof typeof images;",
  "",
];

await fs.writeFile(path.resolve("src/lib/image-data.ts"), lines.join("\n"));
console.log("wrote image-data.ts");
