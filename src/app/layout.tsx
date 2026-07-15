// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter, Barlow } from "next/font/google";
import "./globals.css";
import AppWrapper from "@/components/layout/AppWrapper";

const fontInter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const fontBarlow = Barlow({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-barlow" });

export const metadata: Metadata = {
  title: "CPA 2026 | Executive SaaS",
  description: "Plataforma de auditoría financiera premium",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${fontInter.variable} ${fontBarlow.variable}`}>
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-25..200&display=block" />
      </head>
      {/* Delegamos toda la estructura viva al Wrapper del Cliente */}
      <AppWrapper>{children}</AppWrapper>
    </html>
  );
}