import Image from "next/image";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Aveny",
  description: "Aveny — Product Engineering Studio",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="tr">
      <body className="min-h-screen bg-gray-50 text-gray-900 antialiased">
        <header className="border-b border-gray-200 bg-white">
          <div className="mx-auto max-w-5xl px-6 py-4 flex items-center justify-between">
            <a href="/">
              <Image src="/aveny_logo.svg" alt="Aveny" width={80} height={20} priority />
            </a>
            <a href="/projects" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
              Projeler
            </a>
          </div>
        </header>
        <div className="mx-auto max-w-5xl px-6 py-10">
          {children}
        </div>
      </body>
    </html>
  );
}
