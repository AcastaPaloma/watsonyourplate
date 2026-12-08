import type { Metadata } from "next";
import { Source_Serif_4 } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { site } from "@/data/site";
import "./globals.css";

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});

// The whole site is lower-case: body text via CSS, tab titles / previews here.
const name = site.name.toLowerCase();
const description = site.description.toLowerCase();

export const metadata: Metadata = {
  metadataBase: new URL("https://watyp.vercel.app"),
  title: {
    default: name,
    template: `%s | ${name}`,
  },
  description,
  openGraph: {
    title: name,
    description,
    siteName: name,
    type: "website",
    locale: "en_CA",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sourceSerif.variable} h-full`}>
      <body className="flex min-h-full flex-col lowercase">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
