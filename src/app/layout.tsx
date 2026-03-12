import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import { ReactNode } from "react";
import { cn } from "@/utils/cn";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: "Marek Marek | Web Developer & Designer",
  description: "Portfolio webového vývojáře a designéra Marka Marka",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="cs">
      <body
        className={cn(inter.variable, montserrat.variable, "antialiased")}
      >
        {children}
      </body>
    </html>
  );
}
