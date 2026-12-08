import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import "./globals.css";

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const body = Outfit({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "LIGHTBRIDGE Charity Foundation",
  description:
    "A bridge of light connecting people who can help with people who need hope. Join as a volunteer, partner, or supporter.",
  openGraph: {
    title: "LIGHTBRIDGE Charity Foundation",
    description:
      "A bridge of light for community support, volunteering, and hope in Kigali and beyond.",
    images: ["/brand/logo-wow.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
