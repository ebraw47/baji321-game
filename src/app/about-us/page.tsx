import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Script from 'next/script';
import { DOWNLOAD_URL } from '@/content/home';

export const metadata: Metadata = {
  title: 'About Baji321 Guide | Independent APK Help for Pakistan',
  description: 'baji321app.com.pk is an independent guide for the Baji321 Android APK—download steps, Aviator and slots lobby tips, JazzCash, EasyPaisa and USDT wallet help.',
  keywords: ['Baji321 about', 'Baji321 guide', 'Baji321 APK Pakistan', 'Aviator slots guide', 'JazzCash EasyPaisa help'],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: "https://baji321app.com.pk/about-us",
  },
  openGraph: {
    title: 'About the Baji321 APK Guide | baji321app.com.pk',
    description: 'Independent Pakistani guide site for Baji321 downloads, wallet how-tos, promo explainers and responsible-play reminders—not the app developer.',
    url: "https://baji321app.com.pk/about-us",
    siteName: "Baji321",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://baji321app.com.pk/baji321-game-logo.webp",
        width: 350,
        height: 350,
        alt: "Baji321 official logo used by the independent APK guide",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: 'About the Baji321 APK Guide | baji321app.com.pk',
    description: 'Independent guide for Baji321 APK downloads, Aviator and slots lobby help, and JazzCash, EasyPaisa and USDT wallet walkthroughs.',
    images: ["https://baji321app.com.pk/baji321-game-logo.webp"],
  },
};

export default function AboutPage() {
  return (
    <article className="min-h-screen bg-primary py-12 px-4">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">About Us</h1>
          </div>
          
          {/* Main Content */}
          <div className="bg-secondary rounded-2xl shadow-xl p-8 md:p-12 mb-12">
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16 lg:gap-20 mb-8">
              <div className="w-full md:w-1/3 flex-shrink-0 flex justify-center md:justify-start">
                <Link href="/" className="block">
                  <div className="relative w-[200px] h-[200px] sm:w-[240px] sm:h-[240px] md:w-[300px] md:h-[300px] mx-auto md:mx-0 rounded-lg overflow-hidden glass-card">
                    <Image 
                      src="/baji321-game-logo.webp" 
                      alt="Baji321 official logo with gold dice"
                      title="About the Baji321 APK guide"
                      width={350}
                      height={350}
                      sizes="(max-width: 768px) 280px, 320px"
                      className="object-contain p-4 w-full h-full"
                      priority
                    />
                  </div>
                </Link>
              </div>
              <div className="md:w-2/3 md:pl-4 lg:pl-6">
                <div className="prose prose-lg max-w-none">
                  <p className="text-lg text-gray-300 leading-relaxed mb-6">
                    <Link href="/" className="text-accent hover:underline font-semibold">baji321app.com.pk</Link> is an independent guide site for the <Link href="/" className="text-accent hover:underline font-semibold">Baji321</Link> Android APK used by Pakistani players. We publish download steps, JazzCash and EasyPaisa wallet guides, promo explainers and safety tips—not the app developer itself. <a href={DOWNLOAD_URL} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline font-semibold">Download the official APK</a> when you are ready to install on your phone or emulator.
                  </p>
                  <p className="text-lg text-gray-300 leading-relaxed">
                    Our pages focus on practical how-to content: the official V1.1 (~7MB) download path, JazzCash and EasyPaisa deposits, USDT or crypto transfer screens where listed, invite chests and lucky-draw promos, withdrawal passwords and receiving-account binding—and responsible-play reminders because real-money balances can go down as well as up.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Our Aim Section */}
          <div className="bg-gradient-to-r from-orange-600 to-orange-500 rounded-2xl shadow-xl p-8 md:p-12 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white text-center">What We Publish</h2>
            <p className="text-lg md:text-xl text-white leading-relaxed text-center">
              We keep guides current when APK versions, payment screens or Promo tabs change—covering Aviator, slots, cards, mini games and wallet flows in plain English for Pakistani readers. For anything not covered here, email <a href="mailto:support@baji321app.com.pk" className="underline hover:text-orange-100 font-semibold">support@baji321app.com.pk</a> or use the <Link href="/contact-us" className="underline hover:text-orange-100 font-semibold">contact page</Link>.
            </p>
          </div>
          
          {/* Contact CTA */}
          <div className="bg-secondary rounded-2xl shadow-xl p-8 text-center">
            <h2 className="text-2xl font-bold mb-4 text-white">Have Questions?</h2>
            <p className="text-gray-300 mb-6 text-lg">
              Questions about our guides, download pages or wallet walkthroughs? We respond at support@baji321app.com.pk for site content—not in-app game support.
            </p>
            <Link 
              href="/contact-us" 
              className="inline-block bg-accent hover:bg-accent/90 text-primary font-bold py-3 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      <Script
        id="about-page-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AboutPage",
            "mainEntity": {
              "@type": "Organization",
              "name": "Baji321 Guide",
              "alternateName": "baji321app.com.pk",
              "url": "https://baji321app.com.pk",
              "logo": "https://baji321app.com.pk/baji321app-game-official-logo.webp",
              "description": "Independent guide site for the Baji321 Android APK in Pakistan—downloads, Aviator and slots lobby help, JazzCash, EasyPaisa and USDT wallet walkthroughs, and responsible-play information.",
              "foundingLocation": {
                "@type": "Country",
                "name": "Pakistan"
              },
              "sameAs": [
                "https://www.facebook.com/share/1BzcSyaXZo/?mibextid=wwXIfr"
              ]
            },
            "about": {
              "@type": "Thing",
              "name": "Baji321 APK player guide",
              "description": "Editorial help site for Pakistani users installing and using the Baji321 real-money gaming app"
            },
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": "https://baji321app.com.pk/about-us"
            }
          })
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://baji321app.com.pk" },
              { "@type": "ListItem", "position": 2, "name": "About Us", "item": "https://baji321app.com.pk/about-us" }
            ]
          })
        }}
      />
    </article>
  );
} 