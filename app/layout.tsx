import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ABSTAT — Strategy. Technology. Growth.",
  description:
    "ABSTAT helps businesses grow, strengthen their digital presence and streamline operations through strategy, technology and creative execution.",
  metadataBase: new URL("https://abstatnewwebsite.vercel.app")
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}