import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://sankartk.dev'),
  title: "Sankar Kalyanakumar — Engineering Portfolio",
  description: "Software engineer with six years in financial data systems. Projects: an AI tool where a person approves risky actions, safe queue retries, reconciliation, compliance checks and trading-system testing. Code and write-ups for each.",
  openGraph: {
    title: "Sankar Kalyanakumar \u2014 Engineering Portfolio",
    description: "I build AI that's safe to put near real money and real records. Nine projects with code and write-ups.",
    url: "https://sankartk.dev",
    siteName: "sankartk.dev",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
