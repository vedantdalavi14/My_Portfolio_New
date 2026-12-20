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
  title: "vedant dalavi · software & full stack developer",
  description:
    "Portfolio of Vedant Dalavi, Software & Full Stack Developer building scalable web apps, React Native mobile apps, and Python/AI tools.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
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
