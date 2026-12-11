import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import ThemeToggle from "@/app/components/theme-toggle";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dashboard - Framework Lab",
  description: "Dashboard pengujian framework GoJak TechOps."
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="id" data-theme="light" suppressHydrationWarning>
      <body>
        <div className="app-shell">
          <header className="app-header">
            <Link href="/" className="brand" aria-label="Framework Lab Dashboard">
              <span className="brand-mark">
                <i className="ti ti-layout-dashboard" aria-hidden="true" />
              </span>
              <span className="brand-copy">
                <strong>Framework Lab</strong>
                <small>Application Dashboard</small>
              </span>
            </Link>

            <div className="header-actions">
              <span className="header-label">Dashboard</span>
              <ThemeToggle />
            </div>
          </header>

          <main className="main-content">{children}</main>

          <footer className="app-footer">
            Framework Lab <span>·</span> Dashboard
          </footer>
        </div>
      </body>
    </html>
  );
}
