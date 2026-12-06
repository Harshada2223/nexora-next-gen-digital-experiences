import type { Metadata } from "next";
import "./globals.css";
import { NexoraProvider } from "@/context/NexoraContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingNexaWidget } from "@/components/assistant/FloatingNexaWidget";

export const metadata: Metadata = {
  title: "NEXORA — The Future of Digital Experiences",
  description:
    "One Platform. Infinite Personalized Experiences. AI-powered adaptive digital experience platform with real-time UI morphing, WCAG-first accessibility, and NEXA copilot.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="min-h-screen font-sans antialiased selection:bg-nexora-accent/30 selection:text-nexora-text">
        <NexoraProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-nexora-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
          >
            Skip to main content
          </a>
          <div className="relative flex min-h-screen flex-col">
            <div
              aria-hidden="true"
              className="nexora-secondary-chrome pointer-events-none fixed inset-0 -z-10 bg-nexora-radial"
            />
            <div
              aria-hidden="true"
              className="nexora-secondary-chrome pointer-events-none fixed inset-0 -z-10 bg-nexora-grid bg-[size:56px_56px] opacity-[0.18]"
            />
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
            <FloatingNexaWidget />
          </div>
        </NexoraProvider>
      </body>
    </html>
  );
}
