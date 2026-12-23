import type { Metadata } from "next";
import Link from "next/link";
import PhoneScreenshot from "@/components/PhoneScreenshot";
import { DOWNLOAD_URL } from "@/content/home";
import { getScreenshot } from "@/content/screenshots";

const PAGE_URL = "https://baji321app.com.pk/baji321-login";

export const metadata: Metadata = {
  title: "Baji321 Login Pakistan 2026 | Sign In with Mobile Number",
  description:
    "Login to Baji321 with your registered Pakistani mobile number and password. Recover access, protect OTPs, and open the lobby after a safe sign-in.",
  keywords: [
    "Baji321 login",
    "Baji321 sign in",
    "Baji321 account login",
    "Baji321 password",
    "Baji321 Pakistan login",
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
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Baji321 Login Pakistan 2026",
    description:
      "Sign in to Baji321 with your registered mobile number, recover a forgotten password, and keep OTPs private.",
    url: PAGE_URL,
    siteName: "Baji321",
    locale: "en_US",
    type: "article",
    images: [
      {
        url: "https://baji321app.com.pk/baji321app-game-login-popup-mystery.webp",
        width: 596,
        height: 1024,
        alt: "Baji321 login popup for Pakistani mobile accounts",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Baji321 Login Pakistan 2026",
    description:
      "Step-by-step Baji321 login for Pakistani accounts, password recovery, and safer shared-device use.",
    images: [
      "https://baji321app.com.pk/baji321app-game-login-popup-mystery.webp",
    ],
  },
};

const LOGIN_FAQS = [
  {
    q: "Which details do I use to login to Baji321?",
    a: "Use the same Pakistani mobile number and password created during registration. A different number opens a different account.",
  },
  {
    q: "What should I do if I forget the Baji321 password?",
    a: "Use the in-app recovery path with the registered number. Support should never ask you to send the password or OTP in chat.",
  },
  {
    q: "Can I stay logged in on a shared phone?",
    a: "Avoid saving the password on a shared device. Sign out after the session and remove unknown devices if the app shows a device list.",
  },
  {
    q: "Why does login fail after a successful registration?",
    a: "Check the country code, confirm Caps Lock is off, and make sure you installed the current APK. Then retry on a stable connection.",
  },
] as const;

export default function LoginPage() {
  const loginShot = getScreenshot("login")!;
  const lobbyShot = getScreenshot("home-lobby")!;

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "How to login to Baji321 in Pakistan",
            description:
              "Sign in to Baji321 with the registered Pakistani mobile number and password.",
            url: PAGE_URL,
            totalTime: "PT2M",
            step: [
              {
                "@type": "HowToStep",
                name: "Open the current app",
                text: "Launch the installed Baji321 APK on a stable connection.",
              },
              {
                "@type": "HowToStep",
                name: "Choose Login",
                text: "Open the Login popup instead of creating a second account.",
              },
              {
                "@type": "HowToStep",
                name: "Enter the registered number",
                text: "Type the same +92 mobile number used at signup.",
              },
              {
                "@type": "HowToStep",
                name: "Enter the password",
                text: "Type the account password or start the in-app recovery path.",
              },
              {
                "@type": "HowToStep",
                name: "Open Home or Promo",
                text: "After a successful login, browse the lobby or review current offers.",
              },
            ],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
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
                name: "Baji321 Login",
                item: PAGE_URL,
              },
            ],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: LOGIN_FAQS.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          }),
        }}
      />

      <section className="py-8 md:py-16 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-white">Baji321 </span>
            <span className="text-[#ffd84a]">Login</span>
            <span className="text-white"> for Pakistani Accounts</span>
          </h1>
          <p className="text-lg text-gray-300 leading-relaxed max-w-4xl mx-auto">
            Sign in to Baji321 with the mobile number and password from
            registration. This page covers returning access, recovery, and
            session safety. New players should start with the{" "}
            <Link href="/baji321-register" className="text-accent hover:underline font-semibold">
              Baji321 register guide
            </Link>
            .
          </p>
        </div>

        <div className="flex justify-center my-10">
          <a
            href={DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="download-btn inline-flex items-center gap-3 px-8 py-4 text-lg"
          >
            Download APK to Login
          </a>
        </div>

        <div className="grid grid-cols-2 gap-3 max-w-3xl mx-auto mb-12">
          <PhoneScreenshot {...loginShot} priority showCaption />
          <PhoneScreenshot {...lobbyShot} showCaption />
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#ffd84a]">
          Before you login to Baji321
        </h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Baji321 login happens inside the installed Android app. If the package
          is missing or outdated, install the current file from the{" "}
          <Link href="/download-baji321-game" className="text-accent hover:underline font-semibold">
            download guide
          </Link>{" "}
          first. A clone APK can show a fake login form and steal the password.
        </p>
        <ul className="list-disc pl-5 space-y-2 text-gray-300 mb-8">
          <li>The same +92 number used at registration</li>
          <li>The account password, not the later withdrawal password</li>
          <li>A private device, or a plan to sign out on a shared phone</li>
          <li>A stable connection so the session does not drop mid-login</li>
        </ul>

        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#ffd84a]">
          How to login to Baji321
        </h2>
        <ol className="list-decimal pl-5 space-y-4 text-gray-300 mb-10">
          <li>Launch Baji321 and choose <strong>Login</strong> on the account popup.</li>
          <li>Enter the registered Pakistani mobile number, including the correct country code.</li>
          <li>Type the password carefully. If it fails, use the in-app recovery path instead of guessing until the account locks.</li>
          <li>Complete any extra OTP or device check the app shows.</li>
          <li>Open Home to browse Aviator, slots, and cards, or Promo to review current offers.</li>
        </ol>

        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#ffd84a]">
          Password recovery and OTP safety
        </h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          If Baji321 login fails because the password is forgotten, start
          recovery from the Login popup and use the registered number. Keep the
          SMS code on your own phone. A legitimate helper should not ask for the
          login password, OTP, or withdrawal password.
        </p>
        <p className="text-gray-300 leading-relaxed mb-10">
          After you regain access, change the password if you typed it on a
          shared device. Then review wallet screens before any cash-out. Deposit
          steps stay on the{" "}
          <Link
            href="/deposit-money-in-baji321-game"
            className="text-accent hover:underline font-semibold"
          >
            deposit guide
          </Link>
          , and payout checks stay on the{" "}
          <Link
            href="/withdraw-money-from-baji321-game"
            className="text-accent hover:underline font-semibold"
          >
            withdraw guide
          </Link>
          .
        </p>

        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#ffd84a]">
          Common Baji321 login problems
        </h2>
        <div className="space-y-4 mb-10">
          <div className="glass-card rounded-lg p-6">
            <h3 className="text-xl font-semibold text-white mb-2">
              Wrong number or country code
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Login uses the registration number. If you switched SIMs, recover
              through the original number instead of creating a second account.
            </p>
          </div>
          <div className="glass-card rounded-lg p-6">
            <h3 className="text-xl font-semibold text-white mb-2">
              App opens Register instead
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Switch to the Login tab. Creating another account with a new
              number splits wallet history and can delay withdrawals.
            </p>
          </div>
          <div className="glass-card rounded-lg p-6">
            <h3 className="text-xl font-semibold text-white mb-2">
              Session drops after sign-in
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Retry on a stable connection and update the APK if the lobby never
              loads. Clear only the app cache if support asks you to; do not
              uninstall before you confirm you can still receive the OTP.
            </p>
          </div>
        </div>

        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#ffd84a]">
          Baji321 login FAQ
        </h2>
        <div className="space-y-4 mb-10">
          {LOGIN_FAQS.map((item) => (
            <div key={item.q} className="bg-secondary rounded-lg p-6">
              <h3 className="text-lg font-semibold text-white mb-2">{item.q}</h3>
              <p className="text-gray-300 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>

        <p className="text-gray-300">
          Need a new account?{" "}
          <Link href="/baji321-register" className="text-accent hover:underline font-semibold">
            Register on Baji321
          </Link>
          . For longer OTP and security notes, read the{" "}
          <Link
            href="/blog/baji321-registration-login-guide"
            className="text-accent hover:underline font-semibold"
          >
            account security guide
          </Link>
          .
        </p>
      </section>
    </article>
  );
}
