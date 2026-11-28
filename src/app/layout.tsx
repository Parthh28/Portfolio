import type { Metadata } from "next";
import { Bangers, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const bangers = Bangers({
  variable: "--font-v2-comic",
  subsets: ["latin"],
  weight: ["400"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-v2-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-v2-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Parth Mehta | Web Developer & UI/UX Designer",
  description:
    "Spinning ideas into the web — an interactive Spider-Man graphic-novel portfolio by Parth Mehta.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${bangers.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} v2-root antialiased min-h-screen bg-[#F4EFE6] text-[#111114] selection:bg-[#D90429] selection:text-white`}
      >
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
