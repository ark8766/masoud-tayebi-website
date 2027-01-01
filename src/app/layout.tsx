import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "مسعود طیبی | Masoud Tayebi — کارگردان تئاتر و آکادمی میزانسن",
  description: "وب‌سایت رسمی مسعود طیبی، کارگردان تئاتر، نمایشنامه‌نویس و سرپرست آکادمی هنرهای نمایشی میزانسن",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa">
      <body>{children}</body>
    </html>
  );
}
