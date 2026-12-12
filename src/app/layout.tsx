import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Poppins } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
  preload: true,
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-brand",
  preload: true,
});
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTopWrapper from "@/components/ScrollToTopWrapper";
import WebVitalsTracker from "@/components/WebVitalsTracker";
import { MobileMenuProvider } from "@/components/MobileMenuProvider";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#1f5a51",
  viewportFit: "cover",
  interactiveWidget: "resizes-visual",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://baji321app.com.pk"),
  title: {
    default: "Baji321 Game APK Download Pakistan 2026 | Official Guide",
    template: "%s | Baji321",
  },
  description:
    "Download Baji321 Game APK for Android in Pakistan. Play Aviator, slots, cards and mini games, deposit with JazzCash, EasyPaisa or USDT, claim bonuses, and withdraw real cash on baji321app.com.pk.",
  keywords: [
    "Baji321",
    "Baji321 game",
    "Baji321 download",
    "Baji321 app",
    "Baji321 apk",
    "Baji321 pakistan",
    "Baji321 online",
    "download Baji321",
    "Baji321 real money",
    "Baji321 Aviator",
    "how to play Baji321",
    "Baji321 2026",
    "Baji321 JazzCash",
    "Baji321 EasyPaisa",
    "Baji321 USDT",
    "Android gaming app Pakistan",
    "real money games Pakistan",
    "best earning app Pakistan",
    "slots game Pakistan",
    "Teen Patti online",
  ],
  authors: [{ name: "Baji321 Editorial" }],
  creator: "Baji321",
  publisher: "Baji321",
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
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon", sizes: "any" },
      { url: "/favicon.png", type: "image/png", sizes: "32x32" },
      { url: "/baji321-game-logo.webp", type: "image/webp", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: [{ url: "/favicon.ico", type: "image/x-icon" }],
  },
  verification: {
    google: "8a7c21f6e90a89ef",
  },
  alternates: {
    canonical: "https://baji321app.com.pk",
  },
  openGraph: {
    title: "Baji321 Game APK Download Pakistan 2026 | Official Guide",
    description:
      "Download Baji321 for Android in Pakistan. Aviator, slots, cards, JazzCash & EasyPaisa, USDT options, bonuses and withdrawals — guided on baji321app.com.pk.",
    url: "https://baji321app.com.pk",
    siteName: "Baji321",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://baji321app.com.pk/feature/og-image.webp",
        width: 512,
        height: 512,
        alt: "Baji321 Game — Pakistan Android APK guide",
      },
      {
        url: "https://baji321app.com.pk/feature/og-image-square.webp",
        width: 512,
        height: 512,
        alt: "Baji321 Game — Pakistan Android APK guide",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Baji321 Game APK Download Pakistan 2026 | Official Guide",
    description:
      "Download Baji321 for Android in Pakistan. Aviator, slots, cards, JazzCash & EasyPaisa, USDT options, bonuses and withdrawals.",
    creator: "@baji321",
    images: [
      {
        url: "https://baji321app.com.pk/feature/twitter-card.webp",
        width: 512,
        height: 512,
        alt: "Baji321 Game — Pakistan Android APK guide",
      },
    ],
  },
  applicationName: "Baji321",
  category: "Gaming",
  classification: "Real Money Gaming Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable} suppressHydrationWarning>
      <head>
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black" />
        <link rel="icon" href="/favicon.ico" type="image/x-icon" sizes="any" />
        <link rel="icon" href="/favicon.png" type="image/png" sizes="32x32" />
        <link rel="shortcut icon" href="/favicon.ico" type="image/x-icon" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
        
        {/* Preconnect to external domains for faster loading */}
        <link rel="preconnect" href="https://www.googletagmanager.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        
        {/* Google Analytics - only load if GA ID is set in env (use NEXT_PUBLIC_GA_MEASUREMENT_ID) */}
        {typeof process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID === 'string' &&
         process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID &&
         !/^G-XXXXXXXXXX$/i.test(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}`}
              strategy="lazyOnload"
            />
            <Script id="google-analytics" strategy="lazyOnload">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}', {
                  page_path: window.location.pathname,
                  send_page_view: false,
                  transport_type: 'beacon'
                });
              `}
            </Script>
          </>
        )}
      </head>
      <body
        className={`${poppins.className} ${bebasNeue.variable} antialiased text-white min-h-screen flex flex-col`}
        style={{ minHeight: "100vh" }}
        suppressHydrationWarning
      >
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <div className="absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#ffd84a]/20 blur-3xl" />
          <div className="absolute top-1/3 -right-16 h-80 w-80 rounded-full bg-[#5adcc0]/18 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-[#2f9f8a]/25 blur-3xl" />
        </div>
        <MobileMenuProvider>
          <Header />
          <main className="relative z-10">
          {children}
          </main>
          <Footer />
          <ScrollToTopWrapper />
        </MobileMenuProvider>
        <WebVitalsTracker />
        
        {/* Structured data for Organization */}
        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Baji321",
              "url": "https://baji321app.com.pk",
              "logo": "https://baji321app.com.pk/baji321-game-logo.webp",
              description:
                "Baji321 is a Pakistan-focused Android gaming guide for Aviator, slots, cards and mini games with JazzCash, EasyPaisa and listed crypto wallet paths.",
              sameAs: [
                "https://www.facebook.com/share/1BzcSyaXZo/?mibextid=wwXIfr",
                "https://twitter.com/baji321",
              ],
            })
          }}
        />
        
        {/* Structured data for SoftwareApplication */}
        <Script
          id="app-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              "name": "Baji321",
              "operatingSystem": "Android",
              "applicationCategory": "GameApplication",
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "PKR"
              },
              
            })
          }}
        />
      </body>
    </html>
  );
}
