import type { Metadata } from "next";
import Link from "next/link";
import { DOWNLOAD_URL } from "@/content/home";
import PhoneScreenshot from "@/components/PhoneScreenshot";
import { getScreenshot } from "@/content/screenshots";

const PAGE_URL = "https://baji321app.com.pk/download-baji321-game";

export const metadata: Metadata = {
  title: "Download Baji321 Game APK v1.1 for Android Pakistan 2026",
  description:
    "Independent Baji321 Game APK download guide for Android in Pakistan. Install V1.1 (~7MB), allow unknown apps, check the file, and avoid clone packages before you register.",
  keywords: [
    "Download Baji321",
    "Baji321 APK download",
    "Baji321 Android",
    "Baji321 pakistan apk",
    "Baji321 latest version",
    "Baji321 v1.1",
    "Baji321 install guide",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "Download Baji321 Game APK v1.1 for Android Pakistan",
    description:
      "Independent Baji321 V1.1 APK (~7MB) install guide for Pakistan: trusted download, unknown-app permission, file checks, and first launch.",
    url: PAGE_URL,
    siteName: "Baji321",
    locale: "en_US",
    type: "article",
    images: [
      {
        url: "https://baji321app.com.pk/baji321app-game-home-lobby-aviator-jackpot.webp",
        width: 596,
        height: 1024,
        alt: "Baji321 home lobby after Android APK install",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Download Baji321 Game APK v1.1 for Android Pakistan",
    description:
      "Install the current Baji321 V1.1 APK on Android with this independent Pakistan download guide.",
    images: [
      "https://baji321app.com.pk/baji321app-game-home-lobby-aviator-jackpot.webp",
    ],
  },
};

const DOWNLOAD_FAQS = [
  {
    q: "Is Baji321 on Google Play in Pakistan?",
    a: "Most Pakistani download searches use the Android APK outside Google Play. This independent page walks through the current V1.1 package. Do not install a Play Store clone with a similar name unless you have confirmed it is the same app.",
  },
  {
    q: "How large is the Baji321 APK?",
    a: "The current file is about 7MB. After install and cache, leave around 50MB free so updates and lobby images have room.",
  },
  {
    q: "Why does Android block the Baji321 installer?",
    a: "APK files installed outside Google Play need Allow from this source for the browser or Files app. Enable that one-time permission, install, then you can turn it off again.",
  },
  {
    q: "How can I tell a clone Baji321 APK from the current file?",
    a: "Use the download button on baji321app.com.pk, confirm the package is about 7MB and named for Baji321, and reject extra downloaders, password prompts before install, or WhatsApp-forwarded copies.",
  },
  {
    q: "Can I install Baji321 on an iPhone?",
    a: "This guide covers the Android APK. iPhone users should not sideload Android files. Check whether a mobile-web option is offered in the live product before assuming App Store support.",
  },
  {
    q: "What should I do after Baji321 installs?",
    a: "Open the app, register or log in with a number you control, review the lobby, and set a withdrawal password before a larger deposit. Use the register and login guides on this site for those steps.",
  },
] as const;

const INSTALL_STEPS = [
  {
    title: "Save the current APK",
    text: "Open this page on the Android phone you will use, tap Download Now, and wait until the Baji321 V1.1 file finishes saving. Keep the browser in the foreground on a stable 4G, 5G, or Wi-Fi connection so the ~7MB package is not left half-downloaded.",
  },
  {
    title: "Check the saved file",
    text: "Open Downloads and confirm you have one APK, not a ZIP, extra installer, or second copy that appeared after a pop-up. A renamed clone can use a similar filename while showing different payment screens later.",
  },
  {
    title: "Allow installs from this source",
    text: "If Android blocks the file, open the APK, follow the Settings prompt, and enable Allow from this source for Chrome or your file manager. Samsung, Xiaomi, Oppo, and Vivo menus use slightly different labels, but the permission lives under unknown-app or special-access install controls.",
  },
  {
    title: "Run the installer",
    text: "Tap Install and wait for the progress bar to finish. Play Protect may warn that the app was not reviewed by Google Play. That warning is expected for sideloaded APKs, so the source check in the previous steps still matters.",
  },
  {
    title: "Open Baji321 and finish first launch",
    text: "Launch Baji321 from the app drawer. Register a new account or log in, grant only the permissions needed for play and messages, then browse Home before any deposit. Disable the unknown-source permission afterward if you want tighter device hygiene.",
  },
] as const;

export default function DownloadPage() {
  const lobbyShot = getScreenshot("home-lobby")!;
  const registerShot = getScreenshot("register")!;
  const loginShot = getScreenshot("login")!;
  const successShot = getScreenshot("registration-success")!;
  const supportShot = getScreenshot("support")!;
  const withdrawPasswordShot = getScreenshot("withdraw-password")!;

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                "@id": `${PAGE_URL}#webpage`,
                url: PAGE_URL,
                name: "Download Baji321 Game APK v1.1 for Android Pakistan 2026",
                description:
                  "Independent Baji321 Game APK download and install guide for Android in Pakistan.",
                inLanguage: "en",
                isPartOf: { "@id": "https://baji321app.com.pk/#website" },
                datePublished: "2026-12-12",
                dateModified: "2026-12-23",
              },
              {
                "@type": "SoftwareApplication",
                name: "Baji321",
                operatingSystem: "Android 6.0+",
                applicationCategory: "GameApplication",
                offers: {
                  "@type": "Offer",
                  price: "0",
                  priceCurrency: "PKR",
                  availability: "https://schema.org/InStock",
                },
                downloadUrl: DOWNLOAD_URL,
                softwareVersion: "V1.1",
                fileSize: "~7MB",
                description:
                  "Current Baji321 APK V1.1 (~7MB) for Android in Pakistan. Aviator, slots, cards, mini games, JazzCash, EasyPaisa and USDT deposit options with invite and lucky draw promos.",
                screenshot: [
                  "https://baji321app.com.pk/baji321app-game-home-lobby-aviator-jackpot.webp",
                  "https://baji321app.com.pk/baji321app-game-register-popup-mystery.webp",
                  "https://baji321app.com.pk/baji321app-game-login-popup-mystery.webp",
                  "https://baji321app.com.pk/baji321app-game-registration-success-rewards.webp",
                  "https://baji321app.com.pk/baji321app-game-message-center-support.webp",
                ],
                image: "https://baji321app.com.pk/baji321-game-logo.webp",
                inLanguage: ["en", "ur"],
                countriesSupported: "PK",
              },
              {
                "@type": "HowTo",
                name: "How to download and install Baji321 APK on Android",
                description:
                  "Independent steps to save, check, and install the current Baji321 V1.1 APK on an Android phone in Pakistan.",
                url: PAGE_URL,
                totalTime: "PT5M",
                step: INSTALL_STEPS.map((item, index) => ({
                  "@type": "HowToStep",
                  position: index + 1,
                  name: item.title,
                  text: item.text,
                })),
              },
              {
                "@type": "FAQPage",
                mainEntity: DOWNLOAD_FAQS.map((item) => ({
                  "@type": "Question",
                  name: item.q,
                  acceptedAnswer: { "@type": "Answer", text: item.a },
                })),
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Home",
                    item: "https://baji321app.com.pk",
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "Download Baji321",
                    item: PAGE_URL,
                  },
                ],
              },
            ],
          }),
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
            Independent install guide · V1.1 · ~7MB · December 2026
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed max-w-4xl mx-auto">
            This page is an independent{" "}
            <Link href="/" className="text-accent hover:underline font-semibold">
              Baji321
            </Link>{" "}
            download guide for Pakistani Android users. baji321app.com.pk is not
            the app developer and does not operate the live lobby. Use the button
            below to save the current V1.1 package (~7MB), then follow the
            install checks so you do not open a renamed clone from a third-party
            APK folder.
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
              <svg
                className="h-6 w-6"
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
                ></path>
              </svg>
            </span>
          </a>
        </div>

        <div className="flex justify-center mb-8 px-4">
          <span className="glass-card text-[#4ade80] px-4 sm:px-6 py-2 rounded-full text-sm font-semibold text-center leading-snug">
            Independent guide · Android 6.0+ · Free
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 max-w-5xl mx-auto mb-12">
          <PhoneScreenshot {...lobbyShot} priority showCaption />
          <PhoneScreenshot {...registerShot} showCaption />
          <PhoneScreenshot {...loginShot} showCaption />
          <PhoneScreenshot {...supportShot} showCaption />
        </div>
      </section>

      <section
        className="py-12 px-4 md:px-8 max-w-7xl mx-auto"
        id="download-info"
      >
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-[#ffd84a] text-center">
          Baji321 APK File Snapshot
        </h2>
        <p className="text-gray-300 leading-relaxed max-w-3xl mx-auto mb-8 text-center">
          These details describe the Android package covered by this independent
          guide. Version labels inside the live app can change after an update,
          so reopen this page before you install a later file.
        </p>
        <div className="overflow-hidden rounded-2xl shadow-2xl border border-gray-800 max-w-3xl mx-auto">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-800">
              <tbody className="divide-y divide-gray-800">
                <tr className="glass-card">
                  <td className="py-4 px-6 text-left font-medium text-white">
                    App Name
                  </td>
                  <td className="py-4 px-6 text-left text-white">Baji321</td>
                </tr>
                <tr className="glass-card">
                  <td className="py-4 px-6 text-left font-medium text-white">
                    Version
                  </td>
                  <td className="py-4 px-6 text-left text-white">V1.1</td>
                </tr>
                <tr className="glass-card">
                  <td className="py-4 px-6 text-left font-medium text-white">
                    Size
                  </td>
                  <td className="py-4 px-6 text-left text-white">~7MB</td>
                </tr>
                <tr className="glass-card">
                  <td className="py-4 px-6 text-left font-medium text-white">
                    Required OS
                  </td>
                  <td className="py-4 px-6 text-left text-white">
                    Android 6.0+
                  </td>
                </tr>
                <tr className="glass-card">
                  <td className="py-4 px-6 text-left font-medium text-white">
                    Free storage after install
                  </td>
                  <td className="py-4 px-6 text-left text-white">
                    Around 50MB
                  </td>
                </tr>
                <tr className="glass-card">
                  <td className="py-4 px-6 text-left font-medium text-white">
                    Update
                  </td>
                  <td className="py-4 px-6 text-left text-white">
                    December 2026
                  </td>
                </tr>
                <tr className="glass-card">
                  <td className="py-4 px-6 text-left font-medium text-white">
                    Price
                  </td>
                  <td className="py-4 px-6 text-left text-white">
                    Free (0 PKR)
                  </td>
                </tr>
                <tr className="glass-card">
                  <td className="py-4 px-6 text-left font-medium text-white">
                    This website
                  </td>
                  <td className="py-4 px-6 text-left text-white">
                    Independent guide, not the developer
                  </td>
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
                ></path>
              </svg>
            </span>
          </a>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#ffd84a] text-center">
          Check These Points Before You Download Baji321
        </h2>
        <div className="max-w-4xl mx-auto space-y-4 text-gray-300 leading-relaxed">
          <p>
            Confirm the phone runs Android 6.0 or newer, has a stable
            connection, and can spare about 50MB after install. Mid-range phones
            common in Pakistan handle the compact package, but a nearly full
            storage card can still stop the installer or the first lobby load.
          </p>
          <p>
            Use the phone itself rather than a desktop browser if you plan to
            play on that handset. Saving the APK on a PC and forwarding it
            through WhatsApp, Telegram, or a USB copy is a common way clone
            files enter the install path. If you later want a larger screen, use
            the{" "}
            <Link
              href="/baji321-game-for-pc"
              className="text-accent hover:underline font-semibold"
            >
              Baji321 PC emulator guide
            </Link>{" "}
            after you have the current Android file.
          </p>
          <p>
            Real-money balances can fall as well as rise. Only adults who
            understand local rules should install the app, and nobody should
            deposit money they cannot afford to lose. Read the{" "}
            <Link
              href="/disclaimer"
              className="text-accent hover:underline font-semibold"
            >
              independent-site disclaimer
            </Link>{" "}
            if you want the legal limits of this guide before you continue.
          </p>
        </div>
      </section>

      <section
        className="py-12 px-4 md:px-8 max-w-7xl mx-auto"
        id="download-steps"
      >
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-[#ffd84a] text-center">
            Install Baji321 on Android in Five Steps
          </h2>

          <div className="space-y-6 max-w-4xl mx-auto">
            {INSTALL_STEPS.map((step, index) => (
              <div
                key={step.title}
                className="glass-card rounded-lg p-6 border-l-4 border-[#ffd84a]"
              >
                <h3 className="text-xl font-bold text-[#ffd84a] mb-3">
                  Step {index + 1}: {step.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#ffd84a] text-center">
          Unknown-App Permission on Common Android Skins
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <div className="glass-card rounded-xl p-6">
            <h3 className="text-xl font-semibold mb-3 text-[#ffd84a]">
              Stock Android and Pixel-style menus
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Open Settings, then Apps, then Special app access, then Install
              unknown apps. Choose Chrome, Samsung Internet, or Files, and turn
              on Allow from this source. Return to the APK and tap Install.
            </p>
          </div>
          <div className="glass-card rounded-xl p-6">
            <h3 className="text-xl font-semibold mb-3 text-[#ffd84a]">
              Samsung One UI
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Samsung often sends you from the blocked installer to a single
              Allow from this source switch for that app. If the switch is
              missing, search Settings for “Install unknown apps” and enable the
              browser you used to save Baji321.
            </p>
          </div>
          <div className="glass-card rounded-xl p-6">
            <h3 className="text-xl font-semibold mb-3 text-[#ffd84a]">
              Xiaomi, Redmi, and POCO
            </h3>
            <p className="text-gray-300 leading-relaxed">
              MIUI and HyperOS may add a Security scan or “Install via USB”
              style warning. Allow the browser to install unknown apps, keep
              Play Protect on, and do not disable every security check just to
              finish one sideload.
            </p>
          </div>
          <div className="glass-card rounded-xl p-6">
            <h3 className="text-xl font-semibold mb-3 text-[#ffd84a]">
              Oppo, Realme, and Vivo
            </h3>
            <p className="text-gray-300 leading-relaxed">
              ColorOS and Funtouch usually place the control under Privacy or
              Special access. After install, review the app’s battery and
              background-data permissions if the lobby freezes on first open.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#ffd84a] text-center">
          How to Spot a Fake Baji321 APK
        </h2>
        <div className="max-w-4xl mx-auto space-y-4 text-gray-300 leading-relaxed">
          <p>
            Clone packages often copy the Baji321 name and gold-on-green icon.
            The first warning signs show up before you even open a table: a
            second downloader, a request to install an unrelated cleaner, a file
            much larger than 7MB, or a page that hides the real button behind
            countdown ads.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              Prefer the download button on baji321app.com.pk over shortened
              links and forwarded files.
            </li>
            <li>
              Reject any installer that asks for your JazzCash or EasyPaisa PIN
              before the app is even installed.
            </li>
            <li>
              Treat WhatsApp group copies as untrusted until you can compare them
              with this guide’s current file.
            </li>
            <li>
              After install, the lobby should show Home, Promo, Invite, Deposit,
              and Profile. A lookalike form that asks only for a password and a
              wallet transfer is a stop sign.
            </li>
          </ul>
          <p>
            If you already installed a suspicious copy, uninstall it, change the
            Baji321 password you used, and install again from this page. Do not
            bind a receiving account until the current app opens cleanly.
          </p>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-[#ffd84a] text-center">
          What to Do After Baji321 Opens
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-3xl mx-auto mb-10">
          <PhoneScreenshot {...successShot} showCaption />
          <PhoneScreenshot {...withdrawPasswordShot} showCaption />
        </div>
        <div className="max-w-4xl mx-auto space-y-4 text-gray-300 leading-relaxed">
          <p>
            A successful first launch shows the registration or login popup,
            then the Home lobby with Aviator, Hot games, and the bottom
            navigation. New players should follow the{" "}
            <Link
              href="/baji321-register"
              className="text-accent hover:underline font-semibold"
            >
              Baji321 register guide
            </Link>{" "}
            with a +92 number they control. Returning players can use the{" "}
            <Link
              href="/baji321-login"
              className="text-accent hover:underline font-semibold"
            >
              Baji321 login guide
            </Link>
            .
          </p>
          <p>
            Grant notifications, storage, or camera access only when a screen
            actually needs it. Open the message center once so support paths
            are familiar, then set a withdrawal password before a larger
            deposit. Payment walkthroughs live on the{" "}
            <Link
              href="/deposit-money-in-baji321-game"
              className="text-accent hover:underline font-semibold"
            >
              JazzCash and EasyPaisa deposit page
            </Link>{" "}
            and the{" "}
            <Link
              href="/withdraw-money-from-baji321-game"
              className="text-accent hover:underline font-semibold"
            >
              withdraw guide
            </Link>
            .
          </p>
          <p>
            Start with lower stakes until you understand round speed. Promo
            wheels, invite chests, and first-deposit extras are optional and
            usually come with conditions. This download page stops at install
            and first launch so those wallet steps stay on their own URLs.
          </p>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#ffd84a] text-center">
          Update, Reinstall, or Troubleshoot Baji321
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-secondary px-8 py-8 rounded-lg">
            <h3 className="text-xl font-semibold mb-3 text-[#ffd84a]">
              Update over the existing app
            </h3>
            <p className="text-gray-300 leading-relaxed">
              When a newer package appears, download it from this same guide and
              install over the current app when Android allows it. An in-place
              update usually keeps the login session. Do not mix an update with
              a clone installer from another site.
            </p>
          </div>
          <div className="bg-secondary px-8 py-8 rounded-lg">
            <h3 className="text-xl font-semibold mb-3 text-[#ffd84a]">
              Clean reinstall
            </h3>
            <p className="text-gray-300 leading-relaxed">
              If an update fails, save the mobile number and recovery details,
              uninstall Baji321, restart the phone, and install the current APK
              again. Reinstalling without those details can lock you out of the
              same account.
            </p>
          </div>
          <div className="bg-secondary px-8 py-8 rounded-lg">
            <h3 className="text-xl font-semibold mb-3 text-[#ffd84a]">
              Download stuck or file will not open
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Delete the partial file, switch between Wi-Fi and mobile data, and
              tap Download Now once. A 0KB or truncated APK will not install.
              Clear the browser download list only after the new file finishes.
            </p>
          </div>
          <div className="bg-secondary px-8 py-8 rounded-lg">
            <h3 className="text-xl font-semibold mb-3 text-[#ffd84a]">
              App installs but the lobby stays blank
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Disable battery saver for Baji321, allow background data, and try
              another network. If the first launch still fails, uninstall and
              reinstall from this page rather than a cache-cleaner app that
              offers a “fixed” APK.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-[#ffd84a] text-center">
          What You Get After a Clean Install
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-secondary px-8 py-8 rounded-lg text-center">
            <h3 className="text-xl font-semibold mb-3 text-[#ffd84a]">
              One PKR wallet lobby
            </h3>
            <p className="text-gray-300">
              Aviator, slots, cards, and mini games share one balance instead of
              separate installs. The live PKR figure can rise or fall with each
              session.
            </p>
          </div>

          <div className="bg-secondary px-8 py-8 rounded-lg text-center">
            <h3 className="text-xl font-semibold mb-3 text-[#ffd84a]">
              Local payment screens
            </h3>
            <p className="text-gray-300">
              After install, JazzCash, EasyPaisa, listed online wallets, and
              USDT transfer options appear in the wallet tabs when the current
              build offers them.
            </p>
          </div>

          <div className="bg-secondary px-8 py-8 rounded-lg text-center">
            <h3 className="text-xl font-semibold mb-3 text-[#ffd84a]">
              Promo and invite tools
            </h3>
            <p className="text-gray-300">
              First-deposit extras, lucky-draw wheels, invite chests, and
              mission rewards sit in Promo and Invite. Read each condition
              before you claim.
            </p>
          </div>

          <div className="bg-secondary px-8 py-8 rounded-lg text-center">
            <h3 className="text-xl font-semibold mb-3 text-[#ffd84a]">
              Account safety screens
            </h3>
            <p className="text-gray-300">
              Withdrawal passwords, receiving-account binding, and the security
              center help protect later cash-outs. Finish them before a larger
              deposit.
            </p>
          </div>

          <div className="bg-secondary px-8 py-8 rounded-lg text-center">
            <h3 className="text-xl font-semibold mb-3 text-[#ffd84a]">
              In-app message center
            </h3>
            <p className="text-gray-300">
              Support questions about login, deposits, or withdrawals belong in
              the message center. Do not share OTPs with people who message you
              outside the app.
            </p>
          </div>

          <div className="bg-secondary px-8 py-8 rounded-lg text-center">
            <h3 className="text-xl font-semibold mb-3 text-[#ffd84a]">
              Light daily use
            </h3>
            <p className="text-gray-300">
              The small package and clear menus suit short sessions on everyday
              Android phones. Keep the current version installed so payment
              screens stay current.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-[#ffd84a] text-center">
          Baji321 Download FAQs
        </h2>
        <div className="space-y-4">
          {DOWNLOAD_FAQS.map((item) => (
            <details
              key={item.q}
              className="glass-card rounded-lg border border-gray-700/50"
            >
              <summary className="cursor-pointer p-5 text-lg font-semibold text-white">
                {item.q}
              </summary>
              <div className="p-5 pt-0 text-gray-300 border-t border-gray-700/50">
                {item.a}
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className="pt-6 pb-10 px-4 md:px-8 max-w-7xl mx-auto text-center space-y-4">
        <p className="text-gray-300">
          Next:{" "}
          <Link
            href="/baji321-register"
            className="text-accent hover:underline font-semibold"
          >
            register a Baji321 account
          </Link>
          {" · "}
          <Link
            href="/baji321-login"
            className="text-accent hover:underline font-semibold"
          >
            login to Baji321
          </Link>
          {" · "}
          <Link
            href="/deposit-money-in-baji321-game"
            className="text-accent hover:underline font-semibold"
          >
            deposit with JazzCash &amp; EasyPaisa
          </Link>
          {" · "}
          <Link
            href="/withdraw-money-from-baji321-game"
            className="text-accent hover:underline font-semibold"
          >
            withdraw money from Baji321
          </Link>
        </p>
        <Link
          href="/"
          className="inline-block text-[#e8a317] hover:text-[#e8a317] font-medium transition-colors"
        >
          ← Back to Baji321 home
        </Link>
      </section>
    </article>
  );
}
