import type { Metadata } from "next";
import { Montserrat, Tangerine } from "next/font/google";
import { PrismicPreview } from "@prismicio/next";
import { repositoryName } from "@/prismicio";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
});

const tangerine = Tangerine({
  variable: "--font-tangerine",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "sabelo",
  description:
    "Sabelo is an independent Zimbabwean slow fashion brand rooted in culture, identity and a contemporary approach to design.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${tangerine.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full bg-white text-black font-sans antialiased selection:bg-[#0a0a0a] selection:text-white">
        {children}
        <PrismicPreview repositoryName={repositoryName} />
      </body>
    </html>
  );
}
