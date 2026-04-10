import type { Metadata } from "next";
import "../globals.css";
import QueryProvider from "@/providers/QueryProvider";
import Header from "../components/Header";
import Footer from "../components/Footer";
import CartPanel from "../components/CartPanel";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "WIBESTORE | Ecommerce",
  description: "Find clothes that matches your style",
  icons: {
    icon: "/favicon.ico",
  },
};

import ErrorBoundary from "../components/ErrorBoundary";
import ConnectivityMonitor from "../components/ConnectivityMonitor";

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!["en", "tr"].includes(locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body className="antialiased">
        <NextIntlClientProvider messages={messages}>
          <QueryProvider>
            <ErrorBoundary>
              <Header />
              {children}
              <Footer />
              <CartPanel />
              <ConnectivityMonitor />
            </ErrorBoundary>
          </QueryProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
