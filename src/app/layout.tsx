import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/layout/AppShell";

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The NextTechGen Foundation — Pioneering Web, IoT, Robotics, AI & Hardware",
  description:
    "The NextTechGen Foundation: Advancing technological frontiers across 7 core fields — Web Development, Cybersecurity, IoT, Robotics, ML, AI, and Hardware. Bridging software engineering to smart physical systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={bricolageGrotesque.variable}>
      <body className={`${bricolageGrotesque.className} font-sans`}>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
