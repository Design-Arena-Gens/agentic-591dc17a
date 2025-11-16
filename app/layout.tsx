import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Garden Style Agent",
  description:
    "Adaptive garden style questionnaire powered by an agentic design guide."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
