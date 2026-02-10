import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cell Biology Tutor - Learn About Cells",
  description: "An AI-powered educational chatbot that helps school children learn about cell biology through interactive conversations.",
  keywords: ["cell biology", "education", "learning", "AI tutor", "cells", "science"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
