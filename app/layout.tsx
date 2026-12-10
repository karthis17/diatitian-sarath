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
  maximumScale: 5,
  viewportFit: "cover",
};

const defaultDescription =
  "Evidence-based, practical and Tamil-friendly online nutrition programs by Dietitian Sarath (MSc Clinical Nutrition, 12+ years experience) for weight loss, PCOS/PCOD, thyroid, fertility, hormone balance, menopause, postpartum recovery and women’s wellness.";
const defaultOgImage = `${SITE_URL}/images/sarath-hero.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_CONTACT.brand} – ${SITE_CONTACT.title}`,
    template: `%s | ${SITE_CONTACT.brand}`,
  },
  description: defaultDescription,
  keywords: [
    "Dietitian Sarath",
    "online clinical dietitian India",
    "Tamil nutritionist online",
    "PCOS PCOD dietitian India",
    "thyroid weight loss diet plan",
    "Indian home food diet chart",
    "fertility nutritionist online",
    "postpartum diet plan Tamil",
    "MSc Clinical Nutrition",
    "NASM Certified Nutrition Coach",
  ],
  authors: [{ name: "Dietitian Sarath Kumar P", url: SITE_URL }],
  creator: SITE_CONTACT.brand,
  publisher: SITE_CONTACT.brand,
  applicationName: SITE_CONTACT.brand,
  category: "Health & Nutrition",
  openGraph: {
    type: "website",
    siteName: SITE_CONTACT.brand,
    locale: "en_IN",
    url: `${SITE_URL}/`,
    title: `${SITE_CONTACT.brand} – ${SITE_CONTACT.title}`,
    description: defaultDescription,
    images: [
      {
        url: defaultOgImage,
        alt: "Dietitian Sarath, MSc Clinical Nutrition, Clinical Dietitian and Nutrition Expert",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONTACT.brand} – ${SITE_CONTACT.title}`,
    description: defaultDescription,
    images: [defaultOgImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  manifest: "/manifest.webmanifest",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE_CONTACT.brand,
  alternateName: "Dietitian Sarath Kumar P",
  description: defaultDescription,
  url: `${SITE_URL}/`,
  image: defaultOgImage,
  telephone: SITE_CONTACT.phonePrimaryDisplay,
  email: SITE_CONTACT.email,
  areaServed: "Worldwide",
  priceRange: "₹500 - ₹24,999",
  sameAs: [SITE_CONTACT.whatsappPrimaryUrl, SITE_CONTACT.whatsappSecondaryUrl],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${youngSerif.variable} ${figtree.variable}`}
    >
      <body suppressHydrationWarning={process.env.NODE_ENV === "development"}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <ScrollToTop />
        {children}
      </body>
    </html>
  );
}
