import type { Metadata, Viewport } from "next";
import { Inter, Manrope, Poppins } from "next/font/google";
import { Toaster } from "sonner";
import { businessConfig } from "@/config/site";
import { QuoteProvider } from "@/hooks/useQuoteModal";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomBar } from "@/components/layout/MobileBottomBar";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { QuoteModal } from "@/components/enquiry/QuoteModal";
import { PwaInstallBanner } from "@/components/pwa/PwaInstallBanner";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600"],
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
  weight: ["500", "600", "700", "800", "900"],
});

export const viewport: Viewport = {
  themeColor: "#073B35",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(businessConfig.siteUrl),
  title: {
    default: `${businessConfig.name} | Invisible Grills, Sports Nets & Safety Solutions`,
    template: `%s | ${businessConfig.name}`,
  },
  description: businessConfig.description,
  applicationName: businessConfig.name,
  manifest: "/manifest.json?v=4",
  icons: {
    icon: [
      { url: "/icons/favicon-32x32.png?v=4", sizes: "32x32", type: "image/png" },
      { url: "/icons/icon-192x192.png?v=4", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico?v=4",
    apple: [{ url: "/icons/apple-touch-icon.png?v=4", sizes: "180x180" }],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: businessConfig.shortName,
  },
  openGraph: {
    type: "website",
    siteName: businessConfig.name,
    title: `${businessConfig.name} | ${businessConfig.tagline}`,
    description: businessConfig.description,
    images: [
      {
        url: "/images/hero/balcony-invisible-grill.jpg",
        width: 1200,
        height: 675,
        alt: "Vijay and Sons modern invisible grill balcony installation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${businessConfig.name} | ${businessConfig.tagline}`,
    description: businessConfig.description,
    images: ["/images/hero/balcony-invisible-grill.jpg"],
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: businessConfig.name,
    url: businessConfig.siteUrl,
    description: businessConfig.description,
    logo: `${businessConfig.siteUrl}/icons/icon-512x512.png`,
    ...(businessConfig.contact.phone
      ? { telephone: businessConfig.contact.phone }
      : {}),
    ...(businessConfig.contact.email
      ? { email: businessConfig.contact.email }
      : {}),
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: businessConfig.name,
    url: businessConfig.siteUrl,
  };

  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable} ${poppins.variable}`}>
      <body className="min-h-screen bg-[#F6F8F3] text-[#243631] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([organizationJsonLd, websiteJsonLd]),
          }}
        />
        <QuoteProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[10px] focus:bg-[#A5E849] focus:px-4 focus:py-2 focus:font-heading focus:text-sm focus:font-semibold focus:text-[#073B35]"
          >
            Skip to main content
          </a>
          <Header />
          <main id="main-content" className="min-h-screen">
            {children}
          </main>
          <Footer />
          <MobileBottomBar />
          <WhatsAppButton />
          <QuoteModal />
          <PwaInstallBanner />
          <Toaster position="top-center" richColors />
        </QuoteProvider>
      </body>
    </html>
  );
}
