import { Metadata } from 'next';
import Link from 'next/link';
import { DOWNLOAD_URL } from '@/content/home';
import PhoneScreenshot from '@/components/PhoneScreenshot';

export const metadata: Metadata = {
  title: 'Download Baji321 Game APK v1.1 for Android Pakistan 2026',
  description: 'Download the official Baji321 Game APK V1.1 (~7MB) for Android in Pakistan. Aviator, slots, cards and mini games, JazzCash, EasyPaisa and USDT deposits, invite chests and lucky draw promos.',
  keywords: [
    'Download Baji321',
    'Baji321 APK download',
    'Baji321 Android',
    'Baji321 pakistan apk',
    'Free earning game APK',
    'Baji321 latest version',
    'Baji321 v1.1'
  ],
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
    canonical: "https://baji321app.com.pk/download-baji321-game",
  },
  openGraph: {
    title: 'Download Baji321 Game APK v1.1 for Android Pakistan',
    description: 'Official Baji321 Game APK V1.1 (~7MB). Aviator crash rooms, slots, cards, mini games and PKR wallet play with JazzCash, EasyPaisa and listed crypto channels.',
    url: "https://baji321app.com.pk/download-baji321-game",
    siteName: "Baji321",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://baji321app.com.pk/baji321-game-logo.webp",
        width: 350,
        height: 350,
        alt: "Download Baji321 APK",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Download Baji321 Game APK v1.1 for Android Pakistan',
    description: 'Official Baji321 Game APK V1.1 for Pakistan—Aviator, slots, cards, JazzCash, EasyPaisa and USDT-friendly deposits.',
    images: ["https://baji321app.com.pk/baji321-game-logo.webp"],
  },
};

export default function DownloadPage() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Baji321",
    "operatingSystem": "Android 6.0+",
    "applicationCategory": "GameApplication",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "PKR",
      "availability": "https://schema.org/InStock"
    },
    "downloadUrl": DOWNLOAD_URL,
    "softwareVersion": "V1.1",
    "fileSize": "~7MB",
    "datePublished": "2026-07-01",
    "description": "Official Baji321 APK V1.1 (~7MB) for Android in Pakistan. Aviator, slots, cards, mini games, JazzCash, EasyPaisa and USDT deposit options with invite and lucky draw promos.",
    "screenshot": [
      "https://baji321app.com.pk/baji321-game-pakistan.webp",
      "https://baji321app.com.pk/baji321-game-apk.webp",
      "https://baji321app.com.pk/baji321-game-account.webp",
      "https://baji321app.com.pk/baji321-game-deposit-money.webp",
      "https://baji321app.com.pk/baji321-game-invite-friends-and-earn.webp"
    ],
    "image": "https://baji321app.com.pk/baji321-game-logo.webp",
    "author": {
      "@type": "Organization",
      "name": "Baji321",
      "url": "https://baji321app.com.pk"
    },
    "inLanguage": ["en", "ur"],
    "countriesSupported": "PK"
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://baji321app.com.pk" },
              { "@type": "ListItem", "position": 2, "name": "Download Baji321", "item": "https://baji321app.com.pk/download-baji321-game" }
            ]
          })
        }}
      />
      
      <section className="py-8 md:py-16 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-white">Download </span>
            <span className="text-[#ffd84a]">Baji321 Game APK</span>
            <span className="text-white"> for Android Pakistan</span>
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-300 mb-6">
            Official V1.1 · ~7MB · December 2026
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed max-w-4xl mx-auto">
            <Link href="/" className="text-accent hover:underline font-semibold">Baji321</Link> ships as a compact V1.1 Android APK (~7MB) with Aviator crash games, Hot slots, card tables and mini games in one PKR wallet lobby. Pakistani players fund through JazzCash, EasyPaisa, listed online wallets or USDT transfer screens, then explore Promo for first-deposit boosts, lucky draw wheels and invite chests. Use the button below to grab the current official file from baji321app.com.pk instead of renamed copies on third-party APK folders.
          </p>
        </div>

        <div className="flex justify-center my-12">
          <a 
            href={DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="download-btn relative inline-flex items-center gap-4 px-12 py-6 text-xl group"
          >
            <span>DOWNLOAD NOW</span>
            <span className="download-icon inline-flex rounded-full p-3">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
              </svg>
            </span>
          </a>
        </div>

        <div className="flex justify-center mb-8">
          <span className="glass-card text-[#4ade80] px-6 py-2 rounded-full text-sm font-semibold">
            ⚡ Fast APK Download
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 max-w-5xl mx-auto mb-12">
          <PhoneScreenshot
            src="/baji321app-game-home-lobby-aviator-jackpot.webp"
            alt="Baji321 home lobby with Aviator, jackpot tiles and Hot games after APK install"
            title="Home Lobby"
            width={596}
            height={1024}
            priority
            showCaption
          />
          <PhoneScreenshot
            src="/baji321app-game-register-popup-mystery.webp"
            alt="Baji321 registration popup after install"
            title="Register"
            width={596}
            height={1024}
            showCaption
          />
          <PhoneScreenshot
            src="/baji321app-game-login-popup-mystery.webp"
            alt="Baji321 login popup after install"
            title="Login"
            width={596}
            height={1024}
            showCaption
          />
          <PhoneScreenshot
            src="/baji321app-game-message-center-support.webp"
            alt="Baji321 message center support after install"
            title="Support"
            width={966}
            height={1672}
            showCaption
          />
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto" id="download-info">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-[#ffd84a] text-center">APK File Snapshot</h2>
        <div className="overflow-hidden rounded-2xl shadow-2xl border border-gray-800 max-w-3xl mx-auto">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-800">
              <tbody className="divide-y divide-gray-800">
                <tr className="glass-card">
                  <td className="py-4 px-6 text-left font-medium text-white">App Name</td>
                  <td className="py-4 px-6 text-left text-white">Baji321</td>
                </tr>
                <tr className="glass-card">
                  <td className="py-4 px-6 text-left font-medium text-white">Version</td>
                  <td className="py-4 px-6 text-left text-white">V1.1</td>
                </tr>
                <tr className="glass-card">
                  <td className="py-4 px-6 text-left font-medium text-white">Size</td>
                  <td className="py-4 px-6 text-left text-white">~7MB</td>
                </tr>
                <tr className="glass-card">
                  <td className="py-4 px-6 text-left font-medium text-white">Required OS</td>
                  <td className="py-4 px-6 text-left text-white">Android 6.0+</td>
                </tr>
                <tr className="glass-card">
                  <td className="py-4 px-6 text-left font-medium text-white">Update</td>
                  <td className="py-4 px-6 text-left text-white">December 2026</td>
                </tr>
                <tr className="glass-card">
                  <td className="py-4 px-6 text-left font-medium text-white">Price</td>
                  <td className="py-4 px-6 text-left text-white">Free (0 PKR)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex justify-center mt-8">
          <a 
            href={DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="download-btn inline-flex items-center gap-3 px-8 py-4 text-lg"
          >
            <span>DOWNLOAD NOW</span>
            <span className="download-icon inline-flex rounded-full p-2">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
              </svg>
            </span>
          </a>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto" id="download-steps">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-[#ffd84a] text-center">
            Install Baji321 on Android in Four Steps
          </h2>
          
          <div className="space-y-6 max-w-4xl mx-auto">
            <div className="glass-card rounded-lg p-6 border-l-4 border-[#ffd84a]">
              <h3 className="text-xl font-bold text-[#ffd84a] mb-3">Step 1: Save the Official APK</h3>
              <p className="text-gray-300 leading-relaxed">
                Tap Download Now on this page and wait until the Baji321 package finishes saving. Stick to baji321app.com.pk so you avoid clone files with similar names on third-party APK folders.
              </p>
            </div>

            <div className="glass-card rounded-lg p-6 border-l-4 border-[#4ade80]">
              <h3 className="text-xl font-bold text-[#4ade80] mb-3">Step 2: Allow Browser Installs</h3>
              <p className="text-gray-300 leading-relaxed">
                If Android blocks the file, open Settings → Apps → Special app access → Install unknown apps and enable your browser. This one-time permission is normal for APK files outside the Play Store.
              </p>
            </div>

            <div className="glass-card rounded-lg p-6 border-l-4 border-[#60a5fa]">
              <h3 className="text-xl font-bold text-[#60a5fa] mb-3">Step 3: Run the Installer</h3>
              <p className="text-gray-300 leading-relaxed">
                Open the downloaded APK from your notification shade or Downloads folder, then confirm Install. The compact package usually completes within a minute on mid-range phones common in Pakistan.
              </p>
            </div>

            <div className="glass-card rounded-lg p-6 border-l-4 border-[#c9840f]">
              <h3 className="text-xl font-bold text-[#c9840f] mb-3">Step 4: Register and Explore the Lobby</h3>
              <p className="text-gray-300 leading-relaxed">
                Launch Baji321, verify your mobile number, and browse Home, Promo and Wallet tabs. Start with lower stakes until you understand table speed, then fund your wallet through JazzCash or EasyPaisa when you are ready.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-[#ffd84a] text-center">
          What You Get After Install
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-secondary px-8 py-8 rounded-lg text-center">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-xl font-semibold mb-3 text-[#ffd84a]">Real Wallet Balance</h3>
            <p className="text-gray-300">Play with a live PKR balance that can rise or fall depending on your sessions and bonus use.</p>
          </div>
          
          <div className="bg-secondary px-8 py-8 rounded-lg text-center">
            <div className="text-4xl mb-4">🎮</div>
            <h3 className="text-xl font-semibold mb-3 text-[#ffd84a]">Full Game Lobby</h3>
            <p className="text-gray-300">Aviator, slots, cards and mini games share one wallet instead of separate installs.</p>
          </div>
          
          <div className="bg-secondary px-8 py-8 rounded-lg text-center">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-semibold mb-3 text-[#ffd84a]">Local Wallet Cash-Out</h3>
            <p className="text-gray-300">Withdraw through JazzCash and EasyPaisa paths many Pakistani players already use daily.</p>
          </div>
          
          <div className="bg-secondary px-8 py-8 rounded-lg text-center">
            <div className="text-4xl mb-4">🎁</div>
            <h3 className="text-xl font-semibold mb-3 text-[#ffd84a]">Promo & Rebate Hub</h3>
            <p className="text-gray-300">First-deposit extras, lucky draw wheels, invite chests and mission rewards appear inside Promo and Invite tabs.</p>
          </div>
          
          <div className="bg-secondary px-8 py-8 rounded-lg text-center">
            <div className="text-4xl mb-4">🔒</div>
            <h3 className="text-xl font-semibold mb-3 text-[#ffd84a]">Account Safety Tools</h3>
            <p className="text-gray-300">Withdrawal passwords, receiving-account binding and security center tools help protect cash-outs before larger deposits.</p>
          </div>
          
          <div className="bg-secondary px-8 py-8 rounded-lg text-center">
            <div className="text-4xl mb-4">📱</div>
            <h3 className="text-xl font-semibold mb-3 text-[#ffd84a]">Light Daily Use</h3>
            <p className="text-gray-300">The small package and clear menus suit short sessions on everyday Android phones.</p>
          </div>
        </div>
      </section>

      <section className="pt-6 pb-10 px-4 md:px-8 max-w-7xl mx-auto text-center space-y-4">
        <p className="text-gray-300">
          Next:{" "}
          <Link href="/deposit-money-in-baji321-game" className="text-accent hover:underline font-semibold">
            deposit with JazzCash &amp; EasyPaisa
          </Link>
          {" · "}
          <Link href="/withdraw-money-from-baji321-game" className="text-accent hover:underline font-semibold">
            withdraw money from Baji321
          </Link>
          {" · "}
          <Link href="/baji321-register" className="text-accent hover:underline font-semibold">
            register a Baji321 account
          </Link>
          {" · "}
          <Link href="/baji321-login" className="text-accent hover:underline font-semibold">
            login to Baji321
          </Link>
        </p>
        <Link href="/" className="inline-block text-[#e8a317] hover:text-[#e8a317] font-medium transition-colors">
          ← Back to Baji321 home
        </Link>
      </section>
    </article>
  );
}
