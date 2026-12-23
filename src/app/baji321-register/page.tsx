import type { Metadata } from "next";
import Link from "next/link";
import PhoneScreenshot from "@/components/PhoneScreenshot";
import { DOWNLOAD_URL } from "@/content/home";
import { getScreenshot } from "@/content/screenshots";

const PAGE_URL = "https://baji321app.com.pk/baji321-register";

export const metadata: Metadata = {
  title: "Baji321 Register Pakistan 2026 | Create Account with Mobile OTP",
  description:
    "Register a Baji321 account in Pakistan with a +92 mobile number, OTP check, and a unique password. Follow the independent signup steps before you deposit.",
  keywords: [
    "Baji321 register",
    "Baji321 registration",
    "Baji321 sign up",
    "Baji321 account Pakistan",
    "Baji321 OTP",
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
    title: "Baji321 Register Pakistan 2026",
    description:
      "Create a Baji321 account with a Pakistani mobile number, OTP verification, and a unique password before your first deposit.",
    url: PAGE_URL,
    siteName: "Baji321",
    locale: "en_US",
    type: "article",
    images: [
      {
        url: "https://baji321app.com.pk/baji321app-game-register-popup-mystery.webp",
        width: 596,
        height: 1024,
        alt: "Baji321 registration popup for new Android accounts",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Baji321 Register Pakistan 2026",
    description:
      "Step-by-step Baji321 registration for Pakistani mobile numbers, OTP checks, and first-account setup.",
    images: [
      "https://baji321app.com.pk/baji321app-game-register-popup-mystery.webp",
    ],
  },
};

const REGISTER_FAQS = [
  {
    q: "Do I need a Pakistani number to register on Baji321?",
    a: "Yes. The registration popup expects an active +92 mobile number that can receive the OTP or on-screen verification code.",
  },
  {
    q: "Can I register before installing the APK?",
    a: "No. Install the current Baji321 APK first, then open Register inside the app. This website is a guide and does not create game accounts.",
  },
  {
    q: "Should I deposit immediately after signup?",
    a: "Review any welcome reward popup first, then set a withdrawal password and bind a receiving account before a larger first deposit.",
  },
  {
    q: "What if the OTP never arrives?",
    a: "Confirm the country code, wait for the timer, check SMS filters, and retry on a stable connection. Do not share the code with anyone claiming to be support.",
  },
] as const;

export default function RegisterPage() {
  const registerShot = getScreenshot("register")!;
  const successShot = getScreenshot("registration-success")!;

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "How to register a Baji321 account in Pakistan",
            description:
              "Create a Baji321 account with a Pakistani mobile number, OTP verification, and a unique password.",
            url: PAGE_URL,
            totalTime: "PT4M",
            step: [
              {
                "@type": "HowToStep",
                name: "Install the current APK",
                text: "Download and install Baji321 V1.1 from baji321app.com.pk before opening Register.",
              },
              {
                "@type": "HowToStep",
                name: "Open the Register popup",
                text: "Launch the app and tap Register on the account screen.",
              },
              {
                "@type": "HowToStep",
                name: "Enter a +92 mobile number",
                text: "Choose Pakistan and type an active number you control.",
              },
              {
                "@type": "HowToStep",
                name: "Create a unique password",
                text: "Use a password that is not shared with JazzCash, EasyPaisa, or email accounts.",
              },
              {
                "@type": "HowToStep",
                name: "Complete OTP verification",
                text: "Enter the SMS or on-screen code before it expires, then review any signup reward popup.",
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
                name: "Baji321 Register",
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
            mainEntity: REGISTER_FAQS.map((item) => ({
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
            <span className="text-[#ffd84a]">Register</span>
            <span className="text-white"> in Pakistan</span>
          </h1>
          <p className="text-lg text-gray-300 leading-relaxed max-w-4xl mx-auto">
            Create a Baji321 account with a Pakistani mobile number, OTP check,
            and a unique password. This page covers signup only. After the
            account exists, use the{" "}
            <Link href="/baji321-login" className="text-accent hover:underline font-semibold">
              Baji321 login guide
            </Link>{" "}
            for returning sessions.
          </p>
        </div>

        <div className="flex justify-center my-10">
          <a
            href={DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="download-btn inline-flex items-center gap-3 px-8 py-4 text-lg"
          >
            Download APK Before Registering
          </a>
        </div>

        <div className="grid grid-cols-2 gap-3 max-w-3xl mx-auto mb-12">
          <PhoneScreenshot {...registerShot} priority showCaption />
          <PhoneScreenshot {...successShot} showCaption />
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#ffd84a]">
          What you need before Baji321 registration
        </h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Baji321 registration happens inside the Android app, not on this
          website. Install the current package from the{" "}
          <Link href="/download-baji321-game" className="text-accent hover:underline font-semibold">
            Baji321 APK download guide
          </Link>{" "}
          first. An outdated or renamed APK can show a different form, skip OTP,
          or fail after you type a number.
        </p>
        <ul className="list-disc pl-5 space-y-2 text-gray-300 mb-8">
          <li>An active Pakistani mobile number that can receive SMS</li>
          <li>A stable 4G, 5G, or Wi-Fi connection</li>
          <li>A unique password that is not used on wallet or email accounts</li>
          <li>The current Baji321 V1.1 APK from baji321app.com.pk</li>
        </ul>

        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#ffd84a]">
          How to register a Baji321 account
        </h2>
        <ol className="list-decimal pl-5 space-y-4 text-gray-300 mb-10">
          <li>
            Open Baji321 and tap <strong>Register</strong> on the account popup.
            If Login appears first, switch to the Register tab instead of
            creating a second number later.
          </li>
          <li>
            Select Pakistan (+92) and enter the mobile number you control. A
            mistyped digit can block recovery even if the first screen looks
            successful.
          </li>
          <li>
            Create and confirm a strong password. Do not reuse JazzCash,
            EasyPaisa, or email passwords.
          </li>
          <li>
            Enter the OTP or complete any on-screen check before the timer ends.
            Keep the code private.
          </li>
          <li>
            Review the registration success screen and any welcome reward popup
            before you close it.
          </li>
        </ol>

        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#ffd84a]">
          What to do after signup
        </h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          After Baji321 register succeeds, open Profile and finish the basics
          before you fund the wallet. Set a withdrawal password when the app
          offers it, then bind the JazzCash, EasyPaisa, or bank account you will
          use later. Those payout checks belong on the{" "}
          <Link
            href="/withdraw-money-from-baji321-game"
            className="text-accent hover:underline font-semibold"
          >
            withdraw guide
          </Link>
          , but starting them early prevents a failed first cash-out.
        </p>
        <p className="text-gray-300 leading-relaxed mb-10">
          When you are ready to add PKR, follow{" "}
          <Link
            href="/deposit-money-in-baji321-game"
            className="text-accent hover:underline font-semibold"
          >
            deposit money in Baji321
          </Link>
          . Check Promo for first-deposit extras, but treat bonuses as optional
          and never deposit more than you can afford to lose. Adults 18+ only.
        </p>

        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#ffd84a]">
          Common Baji321 registration problems
        </h2>
        <div className="space-y-4 mb-10">
          <div className="glass-card rounded-lg p-6">
            <h3 className="text-xl font-semibold text-white mb-2">
              OTP delayed or missing
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Confirm +92, disable SMS blockers, and retry after the countdown.
              Switching between Wi-Fi and mobile data can help. Do not send the
              code to anyone offering to “complete registration” for you.
            </p>
          </div>
          <div className="glass-card rounded-lg p-6">
            <h3 className="text-xl font-semibold text-white mb-2">
              Number already registered
            </h3>
            <p className="text-gray-300 leading-relaxed">
              If the app says the number exists, stop and use{" "}
              <Link href="/baji321-login" className="text-accent hover:underline">
                Baji321 login
              </Link>{" "}
              instead of opening a second account. Duplicate accounts can
              complicate wallet binding later.
            </p>
          </div>
          <div className="glass-card rounded-lg p-6">
            <h3 className="text-xl font-semibold text-white mb-2">
              Invite code pressure
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Enter an invitation code only when it belongs to someone you know.
              Skip unknown codes that promise guaranteed rewards.
            </p>
          </div>
        </div>

        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#ffd84a]">
          Baji321 register FAQ
        </h2>
        <div className="space-y-4 mb-10">
          {REGISTER_FAQS.map((item) => (
            <div key={item.q} className="bg-secondary rounded-lg p-6">
              <h3 className="text-lg font-semibold text-white mb-2">{item.q}</h3>
              <p className="text-gray-300 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>

        <p className="text-gray-300">
          Already have an account?{" "}
          <Link href="/baji321-login" className="text-accent hover:underline font-semibold">
            Login to Baji321
          </Link>
          . For OTP and password recovery notes, read the{" "}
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
