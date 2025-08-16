// src/app/layout.tsx
import Navbar from "@/components/Navbar";
import AppKitProvider from "../app/providers";
import type { Metadata } from "next/dist/types";
import { Darker_Grotesque } from "next/font/google";
import "./globals.css";

const darkerGrotesque = Darker_Grotesque({
  variable: "--font-darker-grotesque",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Reown Wallet Demo",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html>
      <body className={`${darkerGrotesque.variable} antialiased`}>
        <AppKitProvider>
          <Navbar />
          {children}
        </AppKitProvider>
      </body>
    </html>
  );
}
