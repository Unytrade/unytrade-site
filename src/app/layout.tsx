import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Unytrade — Distributeur Parfums & Cosmétiques B2B",
  description:
    "Sourcing international, logistique intégrée et distribution B2B de parfums et cosmétiques. Connectez-vous aux plus grandes maisons de parfumerie.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-white text-body">
        {children}
      </body>
    </html>
  );
}
