import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Mute — AI Sign Language Translator",
  description: "Transform speech to sign language in real-time with AI-powered 3D avatars. Supporting ASL, LSM, and LSF.",
  keywords: ["sign language", "ASL", "accessibility", "AI", "transcription", "deaf", "3D avatar"],
  openGraph: {
    title: "Mute — AI Sign Language Translator",
    description: "Transform speech to sign language in real-time with AI-powered 3D avatars.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} antialiased bg-slate-950 text-slate-50 min-h-screen`}>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
