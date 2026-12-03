import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
});

export const metadata: Metadata = {
  title: "sabelo.Club - Premium Fashion, Exquisite Design",
  description:
    "Guided by 'Make You Unforgettable', sabelo is more than fashion. We create distinctive personas, charisma, and stage energy.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} dark h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full bg-[#0a0a0a] text-white font-sans antialiased selection:bg-white selection:text-[#0a0a0a]">
        {children}
      </body>
    </html>
  );
}
