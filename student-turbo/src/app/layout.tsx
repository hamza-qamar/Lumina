import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TurboStudent AI",
  description: "AI Powered Student Productivity",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="flex min-h-screen">
          <Sidebar />
          {/* Main Content Area */}
          <main className="flex-1 ml-64 p-8 overflow-y-auto h-screen bg-black/50">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}