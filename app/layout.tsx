import type { Metadata } from "next";
import Link from "next/link";
import { Clock } from "./components/Clock";
import { NavLinks } from "./components/NavLinks";
import { Stickers } from "./components/Stickers";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lucille Wang",
  description: "Portfolio of Lucille Wang",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="shortcut icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Unkempt:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <Stickers />
        <div className="relative mx-auto flex min-h-screen max-w-3xl flex-col px-8 sm:px-16">
          <header className="sticky top-0 z-10 rounded-b-3xl -mx-8 mb-6 flex flex-wrap items-center gap-3 border-b border-white/70 bg-white/50 px-8 py-4 shadow-[0_10px_30px_rgba(37,99,235,0.10)] backdrop-blur-md sm:-mx-16 sm:px-16">
            <Link href="/" className="flex items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/icon.svg"
                alt="Lucille logo"
                width={28}
                height={28}
                className="rounded-md"
              />
              <span
                className="text-lg font-bold text-ink"
                style={{ fontFamily: '"Unkempt", cursive' }}
              >
                Lucille
              </span>
            </Link>
            <nav className="ml-auto flex items-center gap-1 text-sm font-semibold text-ink/70">
              <NavLinks />
              <span className="mx-1 hidden h-4 w-px bg-sky-200 sm:block" />
              <Clock />
            </nav>
          </header>

          <div className="flex flex-1 flex-col">{children}</div>

          <footer className="py-10 text-center text-xs font-semibold uppercase tracking-[0.2em] text-ink/50">
            © 2026 Lucille Wang. All rights reserved.
          </footer>
        </div>
      </body>
    </html>
  );
}
