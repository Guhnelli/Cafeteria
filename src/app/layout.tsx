import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cafeteria",
  description: "Cafeteria com NEXT",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
