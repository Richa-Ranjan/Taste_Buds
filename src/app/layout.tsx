import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Taste Buds — Catering by Design | Kolkata",
  description: "Thoughtfully planned catering, memorable menus and seamless hospitality in Kolkata.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
