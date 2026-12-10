import type { Metadata } from "next";
import messages from "@/messages/en.json";
import "./globals.css";

export const metadata: Metadata = {
  title: messages.site.name,
  description: messages.site.description,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <p role="status" className="border-b px-4 py-2 text-center text-sm">
          {messages.site.testnetBanner}
        </p>
        {children}
      </body>
    </html>
  );
}
