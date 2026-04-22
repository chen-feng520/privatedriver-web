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

export const metadata = {
  title: 'Guangzhou Private Driver & Executive Transfer | Premier Drive',
  description: 'Hire a premium bilingual private driver in Guangzhou and Shenzhen. Luxury business transfers, factory tour transportation, and itinerary optimization for foreign executives.',
  keywords: 'Guangzhou private driver, Shenzhen private driver, China business transfer, Canton fair driver, bilingual chauffeur Guangzhou',
  openGraph: {
    title: 'Guangzhou Private Driver & Executive Transfer',
    description: 'Premium bilingual private driver services in Guangzhou and Shenzhen.',
    url: '[https://privatedriver.top](https://privatedriver.top)',
    siteName: 'Premier Drive China',
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
