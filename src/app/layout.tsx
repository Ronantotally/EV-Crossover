import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EV Crossover — EV vs ICE Price Parity Engine",
  description:
    "Interactive scenario engine modeling EV vs ICE price parity across vehicle segments, geographies, and major OEMs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
