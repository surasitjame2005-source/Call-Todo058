import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Surasit Watechagul",
  description: "My Next.js Website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100`}
      >
        <div className="flex flex-col min-h-screen">

          {/* Navbar */}
          <Navbar />

          {/* Content */}
          <main className="flex-grow w-[90%] max-w-6xl mx-auto py-10">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              {children}
            </div>
          </main>

          {/* Footer */}
          <Footer />

        </div>
      </body>
    </html>
  );
}