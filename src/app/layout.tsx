import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import Nav from "../components/Nav";
import PromoBanner from "../components/PromoBanner";
import Footer from "../components/Footer";
import ScrollTop from "../components/ScrollTop";

const inter = Inter({
  variable: "--font-inter-var",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat-var",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RENU H2O Water Filtration",
  description: "Pure, certified water solutions for your home.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${montserrat.variable} antialiased`}>
        <PromoBanner />
        <Nav />
        {children}
        <Footer />
        <ScrollTop />
      </body>
    </html>
  );
}
