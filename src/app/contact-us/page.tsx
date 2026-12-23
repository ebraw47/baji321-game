import type { Metadata } from 'next';
import Link from 'next/link';
import PhoneScreenshot from '@/components/PhoneScreenshot';
import { getScreenshot } from '@/content/screenshots';

export const metadata: Metadata = {
  title: 'Contact Baji321 Guide | support@baji321app.com.pk',
  description: 'Email support@baji321app.com.pk about baji321app.com.pk guides—downloads, deposit and withdraw pages, blog posts, privacy or disclaimer questions.',
  keywords: 'contact Baji321, Baji321 support email, support@baji321app.com.pk, Baji321 guide help',
  openGraph: {
    title: 'Contact the Baji321 Guide Team',
    description: 'Reach support@baji321app.com.pk for help with site guides, wallet walkthroughs and editorial questions.',
    url: 'https://baji321app.com.pk/contact-us',
    siteName: 'Baji321',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Contact Us - Baji321',
    description: 'Email support@baji321app.com.pk for baji321app.com.pk guide and content questions.',
  },
  alternates: {
    canonical: 'https://baji321app.com.pk/contact-us',
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function Contact() {
  return (
    <div className="min-h-screen bg-primary py-12 px-4">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">Contact Us</h1>
            <p className="text-lg text-gray-400">Editorial help for our Baji321 APK guides—not in-app game support</p>
          </div>
          
          {/* Main Content */}
          <div className="bg-secondary rounded-2xl shadow-xl p-8 md:p-12 mb-8">
            <div className="prose prose-lg max-w-none">
              <div className="grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-8 items-start mb-8">
                <p className="text-lg text-gray-300 leading-relaxed">
                  <Link href="/" className="text-accent hover:underline font-semibold">baji321app.com.pk</Link> is an independent guide for the Baji321 Android app. Email us about download pages, JazzCash or EasyPaisa walkthroughs, USDT deposit notes, blog guides for Aviator and slots, or legal pages such as our <Link href="/about-us" className="text-accent hover:text-accent font-semibold">About us</Link> and <Link href="/privacy" className="text-accent hover:text-accent font-semibold">privacy policy</Link>. For stuck deposits, withdrawals or login inside the live app, use the in-app message center first; we cannot access your game account from this website.
                </p>
                <PhoneScreenshot {...getScreenshot('support')!} showCaption />
              </div>

              {/* Email Contact Section */}
              <div className="bg-secondary rounded-xl p-6 md:p-8 border-2 border-orange-200 overflow-hidden">
                <div className="flex items-center justify-center mb-4">
                  <svg aria-hidden="true" className="w-16 h-16 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                  </svg>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-center mb-4 text-white">Email Us</h2>
                <p className="text-center mb-4 text-gray-400">Send us your questions or concerns via email</p>
                <div className="flex justify-center w-full min-w-0 overflow-hidden px-4">
                  <a
                    href="mailto:support@baji321app.com.pk"
                    aria-label="Send email to Baji321 support"
                    className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 bg-accent hover:bg-accent/90 text-primary font-bold py-3 px-4 md:py-4 md:px-6 rounded-full text-sm sm:text-base md:text-lg transition-all duration-300 shadow-lg hover:shadow-xl max-w-full min-w-0 overflow-hidden"
                  >
                    <svg className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                    </svg>
                    <span className="break-all">support@baji321app.com.pk</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Help Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-secondary rounded-xl shadow-lg p-6 text-center hover:shadow-2xl transition-shadow duration-300">
              <div className="glass-card rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">Download & Install</h3>
              <p className="text-gray-400 mb-4">Independent V1.1 APK steps for Pakistan</p>
              <Link href="/download-baji321-game" className="text-accent hover:text-accent font-semibold">
                Download Guide →
              </Link>
            </div>

            <div className="bg-secondary rounded-xl shadow-lg p-6 text-center hover:shadow-2xl transition-shadow duration-300">
              <div className="glass-card rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">Privacy Policy</h3>
              <p className="text-gray-400 mb-4">Read our privacy policy</p>
              <Link href="/privacy" className="text-accent hover:text-accent font-semibold">
                Read Policy →
              </Link>
            </div>

            <div className="bg-secondary rounded-xl shadow-lg p-6 text-center hover:shadow-2xl transition-shadow duration-300">
              <div className="glass-card rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">About Us</h3>
              <p className="text-gray-400 mb-4">Who publishes this Baji321 guide site</p>
              <Link href="/about-us" className="text-accent hover:text-accent font-semibold">
                About Us →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            "mainEntity": {
              "@type": "Organization",
              "name": "Baji321",
              "url": "https://baji321app.com.pk",
              "contactPoint": {
                "@type": "ContactPoint",
                "email": "support@baji321app.com.pk",
                "contactType": "Customer Support",
                "availableLanguage": ["English", "Urdu"]
              }
            }
          })
        }}
      />
    </div>
  );
} 