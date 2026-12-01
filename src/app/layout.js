import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata = {
  title: "Ditto by Finshots | Calm, Pull-Only Insurance Advisory",
  description:
    "IRDAI-registered insurance advisory backed by Zerodha & built by Finshots. Calculate your family protection gap with zero outbound sales calls.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${plusJakartaSans.variable}`}
    >
      <body className="bg-ivory text-emerald-forest font-sans antialiased selection:bg-gold/20 selection:text-emerald-forest">
        {children}
      </body>
    </html>
  );
}
