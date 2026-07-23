import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hyperflora SACCO | Empowering Flower Farm Workers in Kenya",
  description: "Hyperflora Regulated NWDT Society Ltd (SASRA CS/NO 12760) - A trusted SACCO serving flower farm workers across Kariki, Carzan, The Flower Source, and Mutimayu. Savings, loans, and financial empowerment.",
  keywords: "SACCO Kenya, flower farm workers, savings, loans, Kariki, Carzan, SASRA regulated",
  openGraph: {
    title: "Hyperflora SACCO",
    description: "Rooted in the Fields. Growing Your Future.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>{children}</body>
    </html>
  );
}
