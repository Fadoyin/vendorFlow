import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "InvntryFlow - Smart Vendor & Inventory Management",
  description: "Unleash efficiency with smart vendor and inventory management. Gain full control over your stock and cultivate strong vendor relationships.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
