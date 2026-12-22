import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
