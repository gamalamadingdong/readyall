import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Inter } from "next/font/google";
import { ThemeToggle } from "@/components/ThemeToggle";
import { AuthStatus } from "@/components/AuthStatus";
import { LcEntryLink } from "@/components/LcEntryLink";
import { themeInitScript } from "@/lib/theme";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ReadyAll — Rowing Hub for Athletes, Coaches, and Community",
  description:
    "The rowing community hub for education, resources, and shared standards, and the home of ReadyAll Training.",
  icons: {
    icon: [
      { url: "/brand/icon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/brand/icon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/brand/icon-180.png", sizes: "180x180" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeInitScript }} /></head>
      <body className={inter.className}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-neutral-200/80 bg-white/85 backdrop-blur dark:border-neutral-800 dark:bg-neutral-950/80">
      <nav aria-label="Main" className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-3 py-3 sm:px-6">
        <Link href="/" aria-label="ReadyAll home" className="flex min-h-11 shrink-0 items-center">
          <Image src="/brand/readyall.svg" alt="" width={2448} height={571} loading="eager" className="h-auto w-24 dark:hidden min-[360px]:w-28 sm:w-36" />
          <Image src="/brand/readyall-dark.svg" alt="" width={2448} height={571} loading="eager" className="hidden h-auto w-24 dark:block min-[360px]:w-28 sm:w-36" />
        </Link>
        <div className="order-3 flex w-full flex-wrap items-center gap-x-2 gap-y-1 text-sm min-[360px]:gap-x-2.5 sm:gap-x-4 text-neutral-600 dark:text-neutral-300 lg:order-none lg:w-auto">
          <Link href="/products" className="inline-flex min-h-11 items-center hover:text-neutral-950 dark:hover:text-white">Apps</Link>
          <Link href="/community" className="inline-flex min-h-11 items-center hover:text-neutral-950 dark:hover:text-white">Community</Link>
          <Link href="/docs" className="inline-flex min-h-11 items-center hover:text-neutral-950 dark:hover:text-white">Docs</Link>
          <AuthStatus />
          <ThemeToggle />
        </div>
        <LcEntryLink className="readyall-training-link inline-flex min-h-11 items-center rounded-md px-2.5 text-xs font-medium min-[360px]:text-sm sm:px-4">
          Open ReadyAll Training
        </LcEntryLink>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-neutral-200 dark:border-neutral-800 py-10">
      <div className="mx-auto max-w-7xl px-6 text-center text-sm text-neutral-500">
        <p>© {new Date().getFullYear()} ReadyAll. Community-supported open source.</p>
        <div className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-3">
          <Link href="/docs" className="hover:text-neutral-800 dark:hover:text-neutral-200">
            Docs
          </Link>
          <Link href="/community" className="hover:text-neutral-800 dark:hover:text-neutral-200">
            Community
          </Link>
          <Link href="/roadmap" className="hover:text-neutral-800 dark:hover:text-neutral-200">
            Roadmap
          </Link>
          <Link href="/feedback" className="hover:text-neutral-800 dark:hover:text-neutral-200">
            Feedback
          </Link>
          <Link href="/support" className="hover:text-neutral-800 dark:hover:text-neutral-200">
            Support
          </Link>
          <a
            href="https://github.com/gamalamadingdong"
            className="tb-accent-text hover:opacity-80"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
