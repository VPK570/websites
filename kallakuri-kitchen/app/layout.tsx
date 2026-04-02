import type { Metadata } from "next";
import { Noto_Serif, Manrope } from "next/font/google";
import "./globals.css";

const notoSerif = Noto_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "800"],
});

export const metadata: Metadata = {
  title: "Kallakuri Kitchen | Premium South Indian Fusion",
  description: "Authentic South Indian flavors, reimagined for the modern table. Experience the heritage of Chennai with a contemporary soul.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${notoSerif.variable} ${manrope.variable} scroll-smooth`}
    >
      <body className="antialiased bg-background text-on-background font-sans selection:bg-primary-container selection:text-on-primary-container">
        {children}
      </body>
    </html>
  );
}
