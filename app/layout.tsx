import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { PrismicPreview } from "@prismicio/next";
import { repositoryName } from "@/prismicio";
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
      className={`${montserrat.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full bg-white text-black font-sans antialiased selection:bg-[#0a0a0a] selection:text-white">
        {children}
        <PrismicPreview repositoryName={repositoryName} />
      </body>
    </html>
  );
}
