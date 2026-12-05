import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NoUploadPDF — Your PDFs, your computer",
  description: "A free PDF toolbox built for privacy. Your files never leave your computer.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
