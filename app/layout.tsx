import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Menu from "./components/Menu";

const titleFont = localFont({
  src: "./fonts/hakkoumincho.ttf",
  display: "swap",
  variable: "--font-title",
});

const bodyFont = localFont({
  src: "./fonts/notoseriftc-variablefont_wght.ttf", 
  display: "swap",
  variable: "--font-body",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-TW">
      <body className={`${titleFont.variable} ${bodyFont.variable} antialiased`}>
        <Menu />
        {children}
      </body>
    </html>
  );
}