import type { Metadata } from "next";
import { Cormorant_Garamond, Lato } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  style: ["normal", "italic"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mała Italia Gorlice | Autentyczna Kuchnia Włoska",
  description: "Prawdziwe włoskie makarony, pizza z pieca opalanego drewnem, tiramisu według receptury z Florencji i wina z najlepszych regionów Italii.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" className={`${cormorant.variable} ${lato.variable}`}>
      <body className="font-[family-name:var(--font-lato)] antialiased bg-[#FAF6EE] text-[#2C1A12]">
        {children}
      </body>
    </html>
  );
}
