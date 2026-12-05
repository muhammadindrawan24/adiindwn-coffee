import type { Metadata, Viewport } from "next";
import { Cinzel, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Adiindwn Coffee — Specialty Coffee Roasters",
    template: "%s · Adiindwn Coffee",
  },
  description:
    "Adiindwn Coffee Roasters — kedai kopi spesialti di Jakarta. Biji Nusantara single origin, disangrai small-batch, dan diseduh dengan presisi.",
  keywords: [
    "specialty coffee Jakarta",
    "kedai kopi spesialti",
    "coffee roastery Jakarta",
    "single origin Nusantara",
    "Adiindwn Coffee",
  ],
  openGraph: {
    title: "Adiindwn Coffee — Specialty Coffee Roasters",
    description:
      "Born from roast. Crafted by hand. Nikmati single origin Nusantara dalam suasana roastery yang hangat dan sinematik.",
    type: "website",
    locale: "id_ID",
    siteName: "Adiindwn Coffee Roasters",
  },
  twitter: {
    card: "summary_large_image",
    title: "Adiindwn Coffee — Specialty Coffee Roasters",
    description:
      "Born from roast. Crafted by hand. Specialty coffee roastery di Jakarta.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0f0d0c",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${cinzel.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-espresso text-cream selection:bg-gold selection:text-espresso">
        {children}
      </body>
    </html>
  );
}
