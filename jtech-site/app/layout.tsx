import type { Metadata, Viewport } from "next";
import { Geist_Mono, Instrument_Serif, Inter } from "next/font/google";
import Effects from "./components/Effects";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
});
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const description =
  "JTECH Digital Ltd. builds AI-powered apps for iPhone, iPad and Mac, and uses AI tools at every step to make them.";

export const metadata: Metadata = {
  metadataBase: new URL("https://jtechlabs.ca"),
  title: "JTECH Digital Ltd. | AI-powered apps",
  description,
  openGraph: {
    title: "JTECH Digital Ltd.",
    description,
    url: "https://jtechlabs.ca",
    siteName: "JTECH Digital",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

// Marks the page as JS-enabled before first paint, so scroll reveals can
// start hidden. If the app bundle never runs, everything is released after
// a few seconds anyway.
const REVEAL_INIT = `document.documentElement.classList.add("js");
setTimeout(function(){document.querySelectorAll(".reveal").forEach(function(e){e.classList.add("is-visible")})},4000);`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrument.variable} ${geistMono.variable}`}
      style={{ background: "#000" }}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: REVEAL_INIT }} />
      </head>
      <body className="min-h-dvh bg-black text-white" style={{ background: "#000", color: "#fff" }}>
        <div className="grain" aria-hidden="true" />
        {children}
        <Effects />
      </body>
    </html>
  );
}
