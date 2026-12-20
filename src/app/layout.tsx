import type { Metadata } from "next";
import { Jersey_15, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jersey = Jersey_15({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-jersey",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "vedant dalavi · python & full stack developer",
  description:
    "Portfolio of Vedant Dhanaji Dalavi (Vedya) — Python & Full Stack Developer, B.E. CSE student at Gogte Institute of Technology, Belagavi. Building web apps, real-time P2P systems, and AI/NLP tools.",
  icons: {
    icon: "/images/favicon.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jersey.variable} ${instrument.variable} ${jetbrains.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-paper text-ink antialiased selection:bg-grass selection:text-paper"
      >
        {children}
      </body>
    </html>
  );
}
