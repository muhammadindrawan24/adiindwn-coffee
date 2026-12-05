import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Craft } from "@/components/Craft";
import { Menu } from "@/components/Menu";
import { Experience } from "@/components/Experience";
import { Visit } from "@/components/Visit";

export default function Home() {
  return (
    <>
      <div className="grain" aria-hidden />
      <Navbar />
      <main className="relative overflow-x-clip">
        <Hero />
        <Marquee />
        <Craft />
        <Menu />
        <Experience />
        <Marquee
          words={[
            "Reservasi Disarankan",
            "Slow Coffee",
            "Small Batch",
            "Made to be Remembered",
            "Jakarta",
          ]}
          tone="warm"
        />
        <Visit />
      </main>
    </>
  );
}
