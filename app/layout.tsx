import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Victoria Emerson | COO, Data Analyst & AI Specialist",
  description: "Dynamic Chief Operating Officer with 20 years of experience in learning and development, technology, and quality assurance, specialising in Data Analytics, AI, and Machine Learning.",
  keywords: ["Victoria Emerson", "Chief Operating Officer", "Data Analyst", "AI Specialist", "Machine Learning", "Data Science", "Ofsted", "Education Technology"],
  authors: [{ name: "Victoria Emerson" }],
  openGraph: {
    title: "Victoria Emerson | COO, Data Analyst & AI Specialist",
    description: "Dynamic Chief Operating Officer with expertise in AI, Machine Learning, and Data Analytics",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
