import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "./accounts.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "CampusDesk AI | Presidency University Helpdesk",
  description: "Ask campus questions in plain language and get answers grounded in university information.",
  openGraph: {
    title: "CampusDesk AI | Presidency University Helpdesk",
    description: "Ask campus questions in plain language and get answers grounded in university information.",
    type: "website",
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0f2a47" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
