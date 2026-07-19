import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CartSheet } from "@/components/cart-sheet";
import { Toaster } from "@/components/ui/sonner";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kebaya Dining Room — Nyonya Fine Dining, George Town",
  description:
    "Kebaya Dining Room is a Nyonya fine-dining restaurant in George Town, Penang, offering a modern take on Classic Straits and Indo-Chinese cuisine across two nightly seatings.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <CartSheet />
        <Toaster position="bottom-right" />
        <script async src="https://delivery-bot-frontend.vercel.app/embed.js" data-slug="spearing"></script>
      </body>
    </html>
  );
}
