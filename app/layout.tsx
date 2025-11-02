import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Kabelesh K | Infrastructure and Middleware Administrator",
  description: "Infrastructure and Middleware Administrator with 6+ years of experience managing IBM ELM, WebSphere Liberty, and WAS ND. Specialized in performance tuning, automation, and high availability deployments.",
  keywords: ["portfolio", "middleware administrator", "IBM ELM", "WebSphere", "WAS ND", "infrastructure", "DevOps"],
  authors: [{ name: "Kabelesh K" }],
  openGraph: {
    title: "Kabelesh K | Infrastructure and Middleware Administrator",
    description: "Expert in managing IBM ELM, WebSphere Liberty, and WAS ND with 6+ years of experience in performance tuning, automation, and high availability deployments.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kabelesh K | Infrastructure and Middleware Administrator",
    description: "Expert in managing IBM ELM, WebSphere Liberty, and WAS ND with 6+ years of experience in performance tuning, automation, and high availability deployments.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
