import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const manrope = localFont({
  src: [
    { path: "../assets/fonts/manrope-latin-500-normal.woff2", weight: "500" },
    { path: "../assets/fonts/manrope-latin-800-normal.woff2", weight: "800" },
  ],
  display: "swap",
});

const title = "Nine Volt | Technology Consulting, Managed IT & Custom Software";
const description =
  "Nine Volt helps you plan technology investments, manage everyday IT, and build software around the way your business works.";
const preview = {
  url: "/nine-volt-preview.png",
  alt: "Nine Volt. One technology partner for your business.",
  width: 1200,
  height: 630,
  type: "image/png",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://ninevolt.io"),
  alternates: { canonical: "/" },
  title,
  description,
  openGraph: {
    type: "website",
    siteName: "Nine Volt",
    url: "/",
    title,
    description,
    images: [preview],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [preview],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={manrope.className}>{children}</body>
    </html>
  );
}
