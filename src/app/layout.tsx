import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { OSProvider } from "@/context/OSContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fathi Quandil | Portfolio OS",
  description:
    "Interactive futuristic desktop operating system portfolio of Fathi Quandil, Software Developer based in Mansoura, Egypt.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="cosmic-slate"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans selection:bg-cyan-500/30 selection:text-cyan-100">
        <OSProvider>{children}</OSProvider>
      </body>
    </html>
  );
}
