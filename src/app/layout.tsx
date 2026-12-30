import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Masoud Tayebi | Theatre Director",
  description: "Official portfolio of theatre director Masoud Tayebi.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fa"><body>{children}</body></html>;
}
