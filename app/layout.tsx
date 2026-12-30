import type { Metadata } from "next";
import "@/styles/globals.css";
import { Inter } from "next/font/google";
import BasketToastComponent from "@/components/shared/toast";


const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

 
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "BARS", template: "%s | BARS" },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html lang="az">
      <body className={`${inter.className}`}>
        {children}
        <BasketToastComponent />
      </body>
    </html>
  );
}