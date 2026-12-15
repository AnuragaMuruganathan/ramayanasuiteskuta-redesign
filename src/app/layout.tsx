import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Noto_Serif } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/MotionProvider";
import SmoothScroll from "@/components/SmoothScroll";
import Intro from "@/components/Intro";

// Decides before first paint whether the intro plays: once per session, not for reduced motion
// or a deep link (#rooms…). If scripts never start, it is taken away after 6 seconds.
const INTRO_GATE = `try{var d=document.documentElement;if(!navigator.webdriver&&!matchMedia("(prefers-reduced-motion: reduce)").matches){d.classList.add("intro-on");setTimeout(function(){if(d.classList.contains("intro-on")){d.classList.remove("intro-on");dispatchEvent(new Event("intro-done"))}},6000)}}catch(e){}`;

// Two typefaces, as on the original site: the logo's EssonnesDisplay for headings, menus and
// buttons, and Noto Serif (the original's text font) for reading text. One weight each.
const essonnes = localFont({
  src: "./fonts/EssonnesDisplay-Regular.woff2",
  weight: "400",
  variable: "--font-essonnes",
  display: "swap",
});
const noto = Noto_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-noto",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default:
      "Ramayana Suites & Resort | Balinese heritage in the heart of Kuta",
    template: "%s | Ramayana Suites & Resort",
  },
  description:
    "Ramayana Suites & Resort blends authentic Balinese hospitality, tropical gardens and contemporary comfort, moments from Kuta Beach in Bali.",
};

export const viewport: Viewport = {
  themeColor: "#1b355e",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${essonnes.variable} ${noto.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_GATE }} />
      </head>
      <body className="flex min-h-svh flex-col">
        <Intro />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-gold focus:px-4 focus:py-2 focus:text-navy"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <MotionProvider>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
