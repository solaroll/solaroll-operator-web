import type { Metadata } from "next";
import { Inter, IBM_Plex_Mono } from "next/font/google";
import messages from "@/messages/en.json";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: messages.site.name,
  description: messages.site.description,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${ibmPlexMono.variable}`}>
      <body className="min-h-screen antialiased">
        <p role="status" className="border-b px-4 py-2 text-center text-sm">
          {messages.site.testnetBanner}
        </p>
        {children}
      </body>
    </html>
  );
}
