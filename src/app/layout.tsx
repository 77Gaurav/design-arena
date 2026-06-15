import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Design Arena",
  description: "Agentic Interview platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="h-full">{children}</body>
    </html>
  );
}
