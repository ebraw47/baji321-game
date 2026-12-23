import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import type { Metadata } from "next";
import PhoneScreenshot from "@/components/PhoneScreenshot";
import ScreenshotLibrary from "@/components/ScreenshotLibrary";
import { imageObjectLicensing } from "@/lib/schemaImageLicensing";
import {
  APK_DETAILS,
  APP_SCREENSHOTS,
  BONUSES,
  CONS,
  DEPOSIT_STEPS,
  DOWNLOAD_STEPS,
  DOWNLOAD_URL,
  FAQS,
  FEATURES,
  GAME_GROUPS,
  getScreenshot,
  HOME_META,
  INSTALL_NOTES,
  LOGIN_STEPS,
  PAYMENT_METHODS,
  PROS,
  REGISTER_STEPS,
  SYSTEM_REQUIREMENTS,
  TIPS,
  WHATS_NEW,
  WITHDRAW_STEPS,
} from "@/content/home";

export const metadata: Metadata = {
  title: {
    default: HOME_META.title,
    template: "%s | Baji321",
  },
  description: HOME_META.description,
  keywords: [
    "Baji321",
    "Baji321 download",
    "Baji321 apk",
    "Baji321 pakistan",
    "Baji321 app",
    "download Baji321",
    "Baji321 jazzcash",
    "Baji321 easypaisa",
    "Baji321 USDT",
    "Baji321 real money",
    "Baji321 Aviator",
    "Baji321 slots",
    "earning app pakistan 2026",
  ],
  openGraph: {
    title: HOME_META.title,
    description: HOME_META.description,
    images: [
      {
        url: "https://baji321app.com.pk/baji321app-game-official-logo.webp",
        width: 512,
        height: 512,
        alt: "Baji321 official app icon for Pakistan Android download",
      },
      {
        url: "https://baji321app.com.pk/feature/og-image.webp",
        width: 512,
        height: 512,
        alt: "Baji321 APK guide for Pakistani players",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_META.title,
    description: HOME_META.description,
    images: [
      "https://baji321app.com.pk/baji321app-game-official-logo.webp",
      "https://baji321app.com.pk/feature/og-image.webp",
    ],
  },
};

function DownloadButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={DOWNLOAD_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`download-btn relative inline-flex items-center gap-3 px-8 py-4 text-lg group ${className}`}
    >
      <span>DOWNLOAD NOW</span>
      <span className="download-icon inline-flex rounded-full p-2">
        <svg
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
          />
        </svg>
      </span>
    </a>
  );
}

export default function Home() {
  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://baji321app.com.pk/#website",
        url: "https://baji321app.com.pk/",
        name: "Baji321",
        description: HOME_META.description,
        inLanguage: "en-US",
      },
      {
        "@type": "WebPage",
        "@id": "https://baji321app.com.pk/#webpage",
        url: "https://baji321app.com.pk/",
        name: HOME_META.title,
        description: HOME_META.description,
        isPartOf: { "@id": "https://baji321app.com.pk/#website" },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: [
            "#overview",
            "#what-is-baji321",
            "#why-trending",
            "#download",
            "#features",
            "#games",
            "#bonuses",
            "#register-login",
            "#deposit-withdraw",
            "#safety",
            "#faq",
          ],
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: "https://baji321app.com.pk/baji321app-game-official-logo.webp",
          width: 512,
          height: 512,
          name: "Baji321",
          description:
            "Official Baji321 app icon used across the Pakistan APK guide.",
          ...imageObjectLicensing,
        },
      },
      {
        "@type": "Organization",
        "@id": "https://baji321app.com.pk/#organization",
        name: "Baji321",
        url: "https://baji321app.com.pk/",
        logo: {
          "@type": "ImageObject",
          url: "https://baji321app.com.pk/baji321-game-logo.webp",
          width: 350,
          height: 350,
          ...imageObjectLicensing,
          creditText: "Baji321 logo",
        },
        contactPoint: {
          "@type": "ContactPoint",
          email: "support@baji321app.com.pk",
          contactType: "Customer Support",
          areaServed: "PK",
        },
      },
      {
        "@type": "SoftwareApplication",
        name: "Baji321",
        operatingSystem: "Android",
        applicationCategory: "GameApplication",
        image: "https://baji321app.com.pk/baji321app-game-official-logo.webp",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "PKR",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.5",
          bestRating: "5",
          ratingCount: "200000",
        },
        downloadUrl: DOWNLOAD_URL,
        softwareVersion: "V1.1",
        fileSize: "~7MB",
        description: HOME_META.description,
        screenshot: APP_SCREENSHOTS.map(
          (shot) => `https://baji321app.com.pk${shot.src}`,
        ),
        author: {
          "@type": "Organization",
          name: "Baji321",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
      {
        "@type": "HowTo",
        name: "How to download and install Baji321 APK on Android",
        description:
          "Step-by-step guide to download the official Baji321 APK in Pakistan and install it safely.",
        step: DOWNLOAD_STEPS.map((text, index) => ({
          "@type": "HowToStep",
          position: index + 1,
          text,
        })),
      },
    ],
  };

  return (
    <>
      <Script
        id="homepage-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      <section
        className="relative overflow-hidden py-10 md:py-16 px-4 md:px-8 max-w-7xl mx-auto"
        style={{ minHeight: "420px" }}
      >
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-40 bg-[radial-gradient(circle_at_80%_20%,rgba(245,197,66,0.18),transparent_40%)]" />
        <div className="md:flex md:items-center md:justify-between md:space-x-12 lg:space-x-16">
          <div className="md:w-[48%] space-y-6">
            <div className="space-y-4">
              <p className="brand-wordmark" aria-hidden="true">
                <span className="brand-wordmark__name">BAJI</span>
                <span className="brand-wordmark__digits">321</span>
              </p>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-semibold leading-snug text-white">
                Baji321 Game APK Download Pakistan 2026
              </h1>
            </div>

            <p
              className="text-lg text-gray-300 leading-relaxed"
              style={{
                contain: "layout style",
                minHeight: "110px",
                display: "block",
              }}
            >
              <Link href="/" className="text-accent hover:underline">
                Baji321
              </Link>{" "}
              is a compact Android lobby for Pakistani players who want Aviator,
              Hot games, slots, cards and mini games in one wallet. Fund with
              JazzCash, EasyPaisa or listed USDT channels, claim first-deposit
              and lucky-draw offers, then withdraw after binding a receiving
              account. This guide covers the trusted APK path, registration,
              payments and safety checks for version 1.1.
            </p>

            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <DownloadButton />
              <Link
                href="/download-baji321-game"
                className="inline-flex items-center px-6 py-4 rounded-full border border-[#ffd84a]/45 text-[#ffd84a] font-semibold hover:bg-[#ffd84a]/15 backdrop-blur-md transition-all"
              >
                Install guide
              </Link>
            </div>

            <div
              className="flex flex-row gap-3 justify-center md:justify-start mt-6"
              style={{ minHeight: "110px" }}
            >
              <div className="glass-card p-5 rounded-2xl text-center flex-1 max-w-[160px]">
                <div className="text-white text-2xl font-bold mb-1">400K+</div>
                <div className="text-gray-300 text-sm">Downloads</div>
              </div>
              <div className="glass-card p-5 rounded-2xl text-center flex-1 max-w-[160px]">
                <div className="text-[#ffd84a] text-2xl font-bold mb-1">
                  4.5★
                </div>
                <div className="text-gray-300 text-sm">150K+ Ratings</div>
              </div>
              <div className="glass-card p-5 rounded-2xl text-center flex-1 max-w-[160px]">
                <div className="text-white text-2xl font-bold mb-1">~7MB</div>
                <div className="text-gray-300 text-sm">App Size</div>
              </div>
            </div>

            <p className="text-gray-400 text-sm md:text-left text-center">
              Free · Android 6.0+ · baji321app.com.pk
            </p>
          </div>

          <figure
            className="mt-10 md:mt-0 md:w-[52%] flex justify-center md:justify-end"
            itemScope
            itemType="https://schema.org/ImageObject"
          >
            <meta itemProp="name" content="Baji321" />
            <meta
              itemProp="description"
              content="Baji321 official logo for the Pakistan Android APK download guide."
            />
            <meta
              itemProp="url"
              content="https://baji321app.com.pk/baji321app-game-official-logo.webp"
            />
            <Image
              src="/baji321app-game-official-logo.webp"
              alt="Baji321 official logo with gold mark on green"
              title="Baji321 – Download APK for Android in Pakistan"
              width={420}
              height={420}
              className="object-contain drop-shadow-2xl w-[200px] h-[200px] sm:w-[240px] sm:h-[240px] md:w-[340px] md:h-[340px] rounded-3xl"
              priority
              fetchPriority="high"
              quality={80}
              sizes="(max-width: 640px) 200px, (max-width: 768px) 240px, 340px"
              itemProp="image"
            />
            <figcaption className="sr-only">
              Baji321 official logo used on baji321app.com.pk
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto" id="download">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-[#ffd84a]">
          Baji321 APK Details
        </h2>
        <div className="overflow-hidden rounded-2xl shadow-2xl border border-gray-800">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-800">
              <tbody className="divide-y divide-gray-800">
                {APK_DETAILS.map((row, index) => (
                  <tr
                    key={row.label}
                    className={
                      index % 2 === 0
                        ? "glass-card"
                        : "glass-card"
                    }
                  >
                    <td className="py-4 px-6 text-left font-medium text-white">
                      {row.label}
                    </td>
                    <td className="py-4 px-6 text-left text-white">
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="overview" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-3xl font-bold mb-8 text-[#ffd84a]">
            Baji321 Overview for Pakistani Players
          </h2>
          <div className="space-y-6">
            <p className="text-gray-300 leading-relaxed">
              Baji321 brings a full casino-style lobby to Android phones used
              across Pakistan. Instead of focusing on one genre only, the app
              mixes Aviator crash rooms, Hot games, slots, cards and mini games
              under searchable category tabs. That wider lobby is a clear gap
              many thin competitor pages skip when they only mention a short
              feature list or a single screenshot.
            </p>
            <p className="text-gray-300 leading-relaxed">
              The wallet side matters just as much as the games. Players can
              top up with JazzCash, EasyPaisa, online wallet channels or listed
              USDT rails, track first-deposit extras and lucky-draw wheels,
              invite friends through chest-style referral popups, and request
              withdrawals after setting a withdrawal password and binding a
              receiving account. If you want one APK for both entertainment and
              local-wallet cash play, Baji321 is built for that routine.
            </p>
          </div>
        </div>
      </section>

      <section
        id="what-is-baji321"
        className="py-12 px-4 md:px-8 max-w-7xl mx-auto"
      >
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-3xl font-bold mb-8 text-[#ffd84a]">
            What Is Baji321 and Who Is It For?
          </h2>
          <div className="space-y-6">
            <p className="text-gray-300 leading-relaxed">
              Baji321 is an Android real-money gaming app aimed at users who
              want quick sessions with a withdrawable balance. Searchers usually
              look for the APK download, Aviator or slots access, JazzCash and
              EasyPaisa deposits, USDT options, bonuses, and whether cash-outs
              actually reach a bound wallet. This site answers those intents
              with practical steps instead of generic hype.
            </p>
            <p className="text-gray-300 leading-relaxed">
              The app fits beginners who need simple menus, as well as regular
              players who check VIP progress, promo wheels, daily missions and
              invite chests. Students and workers who prefer short mobile
              sessions often start on lower stake Aviator or slot rooms, then
              move into cards once they understand the lobby. Responsible limits
              should stay part of every Baji321 session.
            </p>
          </div>
        </div>
      </section>

      <section
        id="why-trending"
        className="py-12 px-4 md:px-8 max-w-7xl mx-auto"
      >
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-3xl font-bold mb-8 text-[#ffd84a]">
            Why Baji321 Is Trending in Pakistan
          </h2>
          <div className="space-y-6">
            <p className="text-gray-300 leading-relaxed">
              Pakistani interest around Baji321 keeps rising because the app
              pairs familiar local wallets with a busy event calendar. First
              deposit extras, lucky-draw wheels, deposit promotion lists, invite
              chests and VIP tiers give people a reason to reopen Promo before
              every top-up. Competitor pages often list bonuses as bullets only;
              here the focus is how those offers connect to JazzCash, EasyPaisa
              and listed crypto deposits.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Social sharing also fuels growth. The invite screen makes it easy
              to share a code and track chest-style claims when friends join.
              When invited players complete qualifying activity, rewards can
              become a second path beside Aviator or slot sessions. Combined
              with a light APK and English/Urdu friendly menus, Baji321 spreads
              quickly on mid-range Android phones.
            </p>
          </div>
        </div>
      </section>

      <section id="how-to-start" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-3xl font-bold mb-8 text-[#ffd84a]">
            Get Started with Baji321 in a Few Minutes
          </h2>
          <div className="space-y-4">
            <p className="text-gray-300 leading-relaxed">
              You do not need a complicated setup before your first lobby visit.
              Follow this short path, then use the deeper download and wallet
              sections below when you are ready to deposit.
            </p>
            <ol className="list-decimal pl-5 space-y-3 text-gray-300">
              <li>
                Follow the{" "}
                <Link
                  href="/download-baji321-game"
                  className="text-accent hover:underline font-semibold"
                >
                  Baji321 APK download guide
                </Link>{" "}
                or tap{" "}
                <a
                  href={DOWNLOAD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline font-semibold"
                >
                  Download Now
                </a>{" "}
                for the current V1.1 file.
              </li>
              <li>Install the file after allowing the required Android source permission.</li>
              <li>Register with your mobile number and verify the OTP.</li>
              <li>Open Promo to review active bonuses before depositing.</li>
              <li>
                Add a small JazzCash, EasyPaisa or listed USDT amount and start
                on a low-stake Aviator or slot room first.
              </li>
            </ol>
          </div>
        </div>
      </section>

      <section className="py-10 px-4 md:py-12 md:px-8 max-w-7xl mx-auto">
        <div className="rounded-2xl border border-[#ffd84a]/15 glass-card p-4 sm:p-6 md:p-8">
          <h2 className="mb-3 text-center text-2xl font-bold text-[#ffd84a] sm:text-3xl md:mb-4 md:text-4xl">
            Real Baji321 Screens Inside Mobile Frames
          </h2>
          <p className="mx-auto mb-6 max-w-2xl text-center text-sm text-gray-300 sm:mb-8 sm:text-base md:mb-10">
            These captures show the Aviator lobby, login and register popups,
            deposit channels, withdrawal request screen and invite chest tools
            you will see after install.
          </p>
          <ScreenshotLibrary screenshots={APP_SCREENSHOTS} />
        </div>
      </section>

      <section id="features" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-accent">
            Main Features Inside the Baji321 App
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feature, index) => (
              <div
                key={feature.title}
                className="bg-secondary px-8 py-8 rounded-lg"
              >
                <h3 className="text-xl font-semibold mb-3 text-accent">
                  {index + 1}. {feature.title}
                </h3>
                <p className="text-gray-300">{feature.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="games" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Popular Games You Can Open in Baji321
          </h2>
          <div className="space-y-8">
            {GAME_GROUPS.map((group) => (
              <div key={group.title}>
                <h3 className="text-2xl font-semibold mb-4 text-[#ffd84a]">
                  {group.title}
                </h3>
                <p className="text-gray-300 mb-4">{group.intro}</p>
                <ul className="list-disc pl-5 space-y-2 text-gray-300">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="bonuses" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Bonuses, Lucky Draws and Invite Chests on Baji321
          </h2>
          <div className="space-y-6 mb-8">
            {BONUSES.map((bonus, index) => (
              <div key={bonus.title} className="glass-card p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-4 text-[#ffd84a]">
                  {index + 1}. {bonus.title}
                </h3>
                <p className="text-gray-300">{bonus.body}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <PhoneScreenshot {...getScreenshot("first-deposit-reward")!} showCaption />
            <PhoneScreenshot {...getScreenshot("bonus-wheel")!} showCaption />
            <PhoneScreenshot {...getScreenshot("lucky-draw")!} showCaption />
            <PhoneScreenshot {...getScreenshot("invite-chests")!} showCaption />
            <PhoneScreenshot {...getScreenshot("daily-missions")!} showCaption />
            <PhoneScreenshot {...getScreenshot("claim-tomorrow")!} showCaption />
            <PhoneScreenshot {...getScreenshot("deposit-promotions")!} showCaption />
            <PhoneScreenshot {...getScreenshot("withdraw-to-deposit-bonus")!} showCaption />
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            How to Download the Official Baji321 APK
          </h2>
          <ol className="list-decimal pl-5 space-y-3 text-gray-300 mb-8">
            {DOWNLOAD_STEPS.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <div className="flex justify-center">
            <DownloadButton />
          </div>
          <p className="text-gray-300 mt-6 text-center">
            Full install walkthrough:{" "}
            <Link
              href="/download-baji321-game"
              className="text-accent hover:underline font-semibold"
            >
              Download Baji321 APK for Android Pakistan
            </Link>
            . After install, use the{" "}
            <Link
              href="/deposit-money-in-baji321-game"
              className="text-accent hover:underline font-semibold"
            >
              deposit guide
            </Link>{" "}
            and{" "}
            <Link
              href="/withdraw-money-from-baji321-game"
              className="text-accent hover:underline font-semibold"
            >
              withdraw guide
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Install Baji321 on Android Safely
          </h2>
          <ul className="list-disc pl-5 space-y-3 text-gray-300">
            {INSTALL_NOTES.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Device Requirements for Baji321
          </h2>
          <div className="overflow-hidden rounded-2xl border border-gray-800">
            <table className="min-w-full divide-y divide-gray-800">
              <tbody className="divide-y divide-gray-800">
                {SYSTEM_REQUIREMENTS.map((row, index) => (
                  <tr
                    key={row.label}
                    className={
                      index % 2 === 0
                        ? "glass-card"
                        : "glass-card"
                    }
                  >
                    <td className="py-4 px-6 font-medium text-white">
                      {row.label}
                    </td>
                    <td className="py-4 px-6 text-white">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section
        id="register-login"
        className="py-12 px-4 md:px-8 max-w-7xl mx-auto"
      >
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Create an Account and Login on Baji321
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-card p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-4 text-[#ffd84a]">
                Registration Steps
              </h3>
              <ol className="list-decimal pl-5 space-y-2 text-gray-300 mb-6">
                {REGISTER_STEPS.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <div className="grid grid-cols-2 gap-3">
                <PhoneScreenshot
                  {...getScreenshot("register")!}
                  showCaption
                />
                <PhoneScreenshot
                  {...getScreenshot("registration-success")!}
                  showCaption
                />
              </div>
            </div>
            <div className="glass-card p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-4 text-[#ffd84a]">
                Login Steps
              </h3>
              <ol className="list-decimal pl-5 space-y-2 text-gray-300 mb-6">
                {LOGIN_STEPS.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <PhoneScreenshot {...getScreenshot("login")!} showCaption />
            </div>
          </div>
          <p className="text-gray-300 mt-6">
            Follow the dedicated{" "}
            <Link href="/baji321-register" className="text-accent hover:underline">
              Baji321 register guide
            </Link>{" "}
            or{" "}
            <Link href="/baji321-login" className="text-accent hover:underline">
              Baji321 login guide
            </Link>
            . For OTP and password troubleshooting, read the{" "}
            <Link
              href="/blog/baji321-registration-login-guide"
              className="text-accent hover:underline"
            >
              account security notes
            </Link>
            .
          </p>
        </div>
      </section>

      <section
        id="deposit-withdraw"
        className="py-12 px-4 md:px-8 max-w-7xl mx-auto"
      >
        <div className="bg-secondary rounded-xl p-8 space-y-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
              JazzCash, EasyPaisa and Wallet Options in Baji321
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PAYMENT_METHODS.map((method) => (
                <div key={method.title} className="glass-card p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-3 text-[#ffd84a]">
                    {method.title}
                  </h3>
                  <p className="text-gray-300">{method.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
              How to Add Money to Your Baji321 Wallet
            </h2>
            <ol className="list-decimal pl-5 space-y-2 text-gray-300 mb-6">
              {DEPOSIT_STEPS.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4 mb-4">
              <PhoneScreenshot
                {...getScreenshot("deposit-online-green")!}
                showCaption
              />
              <PhoneScreenshot
                {...getScreenshot("first-deposit-reward")!}
                showCaption
              />
              <PhoneScreenshot
                {...getScreenshot("deposit-usdt-green")!}
                showCaption
              />
              <PhoneScreenshot
                {...getScreenshot("deposit-crypto-transfer")!}
                showCaption
              />
            </div>
            <p className="text-gray-300">
              Full deposit screenshots and troubleshooting live on the{" "}
              <Link
                href="/deposit-money-in-baji321-game"
                className="text-accent hover:underline"
              >
                deposit money guide
              </Link>
              .
            </p>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
              How to Withdraw Winnings from Baji321
            </h2>
            <ol className="list-decimal pl-5 space-y-2 text-gray-300 mb-6">
              {WITHDRAW_STEPS.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4 mb-4">
              <PhoneScreenshot
                {...getScreenshot("withdraw-password")!}
                showCaption
              />
              <PhoneScreenshot
                {...getScreenshot("receiving-accounts")!}
                showCaption
              />
              <PhoneScreenshot
                {...getScreenshot("withdraw-request")!}
                showCaption
              />
              <PhoneScreenshot
                {...getScreenshot("withdraw-crypto")!}
                showCaption
              />
            </div>
            <p className="text-gray-300">
              See limits, binding tips and cash-out checks on the{" "}
              <Link
                href="/withdraw-money-from-baji321-game"
                className="text-accent hover:underline"
              >
                withdrawal guide
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Practical Tips to Play Smarter on Baji321
          </h2>
          <ul className="list-disc pl-5 space-y-3 text-gray-300">
            {TIPS.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            What Changed in the Latest Baji321 Version
          </h2>
          <ul className="list-disc pl-5 space-y-3 text-gray-300">
            {WHATS_NEW.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Pros and Cons of Using Baji321
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-card p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3 text-[#ffd84a]">
                Pros
              </h3>
              <ul className="list-disc pl-5 space-y-2 text-gray-300">
                {PROS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="glass-card p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3 text-[#ffd84a]">
                Cons
              </h3>
              <ul className="list-disc pl-5 space-y-2 text-gray-300">
                {CONS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="safety" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Safety Checks Before You Deposit on Baji321
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-8 items-start">
            <div>
              <p className="text-gray-300 leading-relaxed mb-4">
                Download only from this site’s official button, protect OTPs, and
                avoid sharing passwords in chats. Set a withdrawal password when
                offered, and review receiving-account details with a small test
                cash-out before sending larger amounts. Real-money apps always
                carry risk, so set a budget and treat bonuses as optional value
                rather than guaranteed profit.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Use the in-app message center for account questions, and for a
                fuller checklist read{" "}
                <Link
                  href="/blog/is-baji321-safe-pakistan"
                  className="text-accent hover:underline"
                >
                  Is Baji321 safe in Pakistan?
                </Link>
              </p>
            </div>
            <PhoneScreenshot {...getScreenshot("support")!} showCaption />
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Prefer a Bigger Screen? Try Baji321 on PC
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-8 items-start">
            <div>
              <p className="text-gray-300 leading-relaxed mb-4">
                Most Pakistani downloads use Android phones, but a Windows
                Android emulator can run the same APK on a laptop when you want
                a wider lobby view for Aviator or slots. Install a trusted
                emulator, import the Baji321 package from this site, then
                register with the same careful wallet habits you would use on
                mobile.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Follow the full emulator checklist on the{" "}
                <Link
                  href="/baji321-game-for-pc"
                  className="text-accent hover:underline"
                >
                  Baji321 for PC guide
                </Link>
                .
              </p>
            </div>
            <PhoneScreenshot {...getScreenshot("home-lobby")!} showCaption />
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Baji321 Guides Worth Reading Next
          </h2>
          <ul className="list-disc pl-5 space-y-3 text-gray-300">
            <li>
              <Link
                href="/blog/baji321-apk-download-install-guide"
                className="text-accent hover:underline"
              >
                How to download and install the Baji321 APK
              </Link>
            </li>
            <li>
              <Link href="/baji321-register" className="text-accent hover:underline">
                Register a Baji321 account with a Pakistani number
              </Link>
            </li>
            <li>
              <Link href="/baji321-login" className="text-accent hover:underline">
                Login to Baji321 and recover access
              </Link>
            </li>
            <li>
              <Link
                href="/blog/baji321-bonuses-vip-referral-guide"
                className="text-accent hover:underline"
              >
                Bonuses, VIP levels and referral chests
              </Link>
            </li>
            <li>
              <Link
                href="/deposit-money-in-baji321-game"
                className="text-accent hover:underline"
              >
                JazzCash, EasyPaisa and USDT deposits
              </Link>
            </li>
            <li>
              <Link
                href="/withdraw-money-from-baji321-game"
                className="text-accent hover:underline"
              >
                Withdrawal password and receiving accounts
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            How to Contact Baji321 Support
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-card p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3 text-[#ffd84a]">
                In-App Support
              </h3>
              <p className="text-gray-300">
                Use the Support tab inside the app for deposit, login and
                withdrawal questions tied to your account ID.
              </p>
            </div>
            <div className="glass-card p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3 text-[#ffd84a]">
                Site Contact
              </h3>
              <p className="text-gray-300">
                For guide feedback on baji321app.com.pk, open the{" "}
                <Link href="/contact-us" className="text-accent hover:underline">
                  contact page
                </Link>
                .
              </p>
            </div>
            <div className="glass-card p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3 text-[#ffd84a]">
                FAQ First
              </h3>
              <p className="text-gray-300">
                Many wallet and install answers are already covered in the FAQ
                section below and inside the app help center.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-3xl font-bold mb-8 text-[#ffd84a]">
            Frequently Asked Questions about Baji321
          </h2>
          <div className="space-y-4">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="group glass-card rounded-xl border border-gray-700 hover:border-[#ffd84a]/50 transition-all duration-300 shadow-md hover:shadow-lg"
              >
                <summary className="flex items-center justify-between p-4 cursor-pointer text-white font-medium hover:text-[#ffd84a] transition-colors">
                  {item.q}
                  <span className="transition group-open:rotate-180">
                    <svg
                      fill="none"
                      height="24"
                      shapeRendering="geometricPrecision"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      viewBox="0 0 24 24"
                      width="24"
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </span>
                </summary>
                <div className="p-4 pt-0 text-gray-300 border-t border-gray-700/50">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="pt-12 pb-4 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Final Verdict on Baji321 for Pakistan
          </h2>
          <div className="space-y-4">
            <p className="text-gray-300">
              Baji321 stands out when you want one Android APK with a mixed
              lobby, local wallet support and active promo tools. Use the
              official download, finish account security steps, start with a
              controlled deposit, and lean on the dedicated deposit, withdraw and
              safety guides when you need detail. Play for entertainment first,
              keep limits clear, and Baji321 becomes a clearer, more practical
              option than thin competitor pages that skip real wallet guidance.
            </p>
            <div className="flex justify-center pt-4">
              <DownloadButton />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
