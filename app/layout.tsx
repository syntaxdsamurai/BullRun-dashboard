import type { Metadata } from "next";
import { Patrick_Hand, Space_Mono } from "next/font/google"; // New Fonts
import "./globals.css";

// 1. Handwriting font for UI elements
const patrickHand = Patrick_Hand({
    weight: "400",
    subsets: ["latin"],
    variable: "--font-sketch",
});

// 2. Monospace font for the numbers (finance needs readability)
const spaceMono = Space_Mono({
    weight: ["400", "700"],
    subsets: ["latin"],
    variable: "--font-mono",
});

export const metadata: Metadata = {
    title: "BullRun | Sketch Edition",
    description: "Asset tracking for the cartoon capitalist.",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
        <body className={`${patrickHand.variable} ${spaceMono.variable} font-sketch bg-[#f0f0f0] text-black antialiased`}>
        {children}
        </body>
        </html>
    );
}