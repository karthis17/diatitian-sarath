import type { Metadata, Viewport } from "next";
import { Figtree, Young_Serif } from "next/font/google";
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
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: {
    default: "Dietitian Sarath – Clinical Dietitian & Nutrition Expert",
    template: "%s | Dietitian Sarath",
  },
  description:
    "Evidence-based, practical and Tamil-friendly online nutrition programs by Dietitian Sarath (MSc Clinical Nutrition) for weight loss, PCOS/PCOD, thyroid, fertility, hormone balance, menopause, postpartum recovery and women’s wellness.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${youngSerif.variable} ${figtree.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
