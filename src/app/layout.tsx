import type { Metadata } from "next";
import { Homemade_Apple, Inria_Serif } from "next/font/google";
import "./globals.css";

const homemadeApple = Homemade_Apple({
  weight: "400",
  variable: "--font-homemade-family",
});

const inriaSerif = Inria_Serif({
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-inria-family",
});

export const metadata: Metadata = {
  title: "iptsu — Art Portfolio",
  description: "Explore iptsu's art portfolio and commission information.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${homemadeApple.variable} ${inriaSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
