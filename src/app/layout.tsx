import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import BackgroundMesh from "@/components/BackgroundMesh";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "a2 Valencia | Software y Desarrollo",
  description: "Distribuidores oficiales de a2 Softway y Desarrollo de Software",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${outfit.className} antialiased bg-background text-foreground min-h-screen flex flex-col`}>
        <BackgroundMesh />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
