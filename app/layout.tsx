import type { Metadata, Viewport } from "next";
import { Figtree, Young_Serif } from "next/font/google";
import { ScrollToTop } from "@/components/ScrollToTop";
import { SITE_CONTACT, SITE_URL } from "@/lib/services";
import "./globals.css";

const youngSerif = Young_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-young-serif",
});

const figtree = Figtree({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-figtree",
});

export const viewport: Viewport = {
  themeColor: "#fffbfc",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_CONTACT.brand} – ${SITE_CONTACT.title}`,
    template: `%s | ${SITE_CONTACT.brand}`,
  },
  description:
    "Evidence-based, practical and Tamil-friendly online nutrition programs by Dietitian Sarath (MSc Clinical Nutrition) for weight loss, PCOS/PCOD, thyroid, fertility, hormone balance, menopause, postpartum recovery and women’s wellness.",
  openGraph: {
    type: "website",
    siteName: SITE_CONTACT.brand,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${youngSerif.variable} ${figtree.variable}`}
    >
      <body>
        <ScrollToTop />
        {children}
      </body>
    </html>
  );
}
