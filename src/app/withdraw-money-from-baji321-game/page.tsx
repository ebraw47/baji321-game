import { Metadata } from 'next';
import Link from 'next/link';
import { imageObjectLicensing } from '@/lib/schemaImageLicensing';
import { DOWNLOAD_URL } from '@/content/home';
import PhoneScreenshot from '@/components/PhoneScreenshot';

export const metadata: Metadata = {
  title: 'Withdraw Money from Baji321 to JazzCash or EasyPaisa',
  description: 'Withdraw money from Baji321 with a withdrawal password, JazzCash, EasyPaisa or bank receiving accounts, plus convert-to-crypto where shown. Pakistan withdrawal guide.',
  keywords: 'withdraw Baji321, withdrawal password Baji321, receiving account Baji321, convert to crypto Baji321, JazzCash withdrawal, EasyPaisa cash out',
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
  openGraph: {
    title: 'Withdraw Money from Baji321 to JazzCash or EasyPaisa',
    description: 'Step-by-step guide to withdraw PKR from Baji321 using JazzCash, EasyPaisa and bank binding.',
    url: 'https://baji321app.com.pk/withdraw-money-from-baji321-game',
    siteName: 'Baji321',
    type: 'article',
    images: [
      {
        url: 'https://baji321app.com.pk/baji321-game-account.webp',
        width: 794,
        height: 1408,
        alt: 'Baji321 account wallet with withdrawal and payment controls',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cash Out from Baji321 via JazzCash & EasyPaisa',
    description: 'Learn how to withdraw PKR from Baji321 with our complete Pakistani cash-out guide.',
    images: ['https://baji321app.com.pk/baji321-game-account.webp'],
  },
  alternates: {
    canonical: 'https://baji321app.com.pk/withdraw-money-from-baji321-game',
  },
};

export default function WithdrawMoneyPage() {
  return (
    <article className="min-h-screen bg-primary" itemScope itemType="https://schema.org/Article">
      <section className="relative py-12 md:py-20 bg-secondary border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Withdraw Money from Baji321 to JazzCash or EasyPaisa
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8">
              Withdrawal password, receiving accounts, JazzCash, EasyPaisa, bank binding and convert-to-crypto options
            </p>
            <Link
              href={DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="download-btn inline-flex items-center px-8 py-4 text-lg"
            >
              Download & Open Wallet
            </Link>
            <PhoneScreenshot
              src="/baji321app-game-request-withdrawal-normal.webp"
              alt="Baji321 normal withdrawal request screen with amount and channel fields"
              title="Baji321 withdrawal request screen"
              width={794}
              height={1408}
              priority
              className="mt-10"
            />
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-secondary rounded-2xl shadow-xl p-8 md:p-12">
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                <Link href="/" className="text-accent hover:underline font-semibold">Baji321</Link> keeps Aviator, slots and card winnings inside the same PKR wallet you use for deposits. Before your first payout, set a withdrawal password and bind receiving accounts for JazzCash, EasyPaisa or bank cards under Wallet → Withdrawal. Some builds also offer convert-to-crypto when you prefer USDT-style rails instead of local wallets. If the app is not installed, follow the <Link href="/download-baji321-game" className="text-accent hover:underline font-semibold">Baji321 APK download guide</Link> or <a href={DOWNLOAD_URL} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline font-semibold">Download Now</a>, then <Link href="/baji321-register" className="text-accent hover:underline font-semibold">register a Baji321 account</Link> and <Link href="/baji321-login" className="text-accent hover:underline font-semibold">login to Baji321</Link> before the first payout.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Promo or invite chest balances may need turnover before they become withdrawable—read on-screen locks before you submit a large request. Many players run a small test cash-out after binding accounts. Empty wallet? See <Link href="/deposit-money-in-baji321-game" className="text-accent hover:underline font-semibold">deposit money in Baji321</Link> for JazzCash, EasyPaisa, online wallet and USDT top-up steps.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-6 text-white">
              Set up payouts before you withdraw
            </h2>
            <p className="text-center text-gray-300 max-w-3xl mx-auto mb-10">
              Finish these screens once so later Aviator or slots winnings can cash out without rushed mistakes.
            </p>
            <div className="grid gap-8 md:grid-cols-2">
              <div className="bg-secondary rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-accent mb-3">Withdrawal password</h3>
                <p className="text-gray-300 mb-4">
                  Create and remember a withdrawal password separate from your login OTP. You will enter it on cash-out requests—do not share it with agents or fake support chats.
                </p>
                <PhoneScreenshot
                  src="/baji321app-game-withdrawal-password-setup.webp"
                  alt="Baji321 withdrawal password setup screen"
                  title="Set withdrawal password in Baji321"
                  width={796}
                  height={1406}
                  className="mt-4"
                />
              </div>
              <div className="bg-secondary rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-accent mb-3">Receiving accounts</h3>
                <p className="text-gray-300 mb-4">
                  Bind JazzCash, EasyPaisa or bank details under receiving-account methods. Names and numbers should match your Baji321 profile to reduce rejected payouts.
                </p>
                <PhoneScreenshot
                  src="/baji321app-game-receiving-account-methods.webp"
                  alt="Baji321 receiving account methods for JazzCash EasyPaisa and bank"
                  title="Baji321 receiving account binding"
                  width={796}
                  height={1406}
                  className="mt-4"
                />
              </div>
              <div className="bg-secondary rounded-xl shadow-lg p-6 md:col-span-2">
                <h3 className="text-xl font-bold text-accent mb-3">Convert to crypto (when listed)</h3>
                <p className="text-gray-300 mb-4">
                  Some profiles show convert-to-crypto on withdrawal instead of direct JazzCash. Confirm destination address, network and fees on the live screen before you submit—crypto mistakes are hard to reverse.
                </p>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  <PhoneScreenshot
                    src="/baji321app-game-withdrawal-convert-to-crypto.webp"
                    alt="Baji321 convert withdrawal balance to crypto option"
                    title="Withdraw to Crypto"
                    width={964}
                    height={1654}
                    showCaption
                  />
                  <PhoneScreenshot
                    src="/baji321app-game-withdrawal-no-wallet-link.webp"
                    alt="Baji321 withdrawal screen when no wallet is linked"
                    title="Link Wallet First"
                    width={964}
                    height={1654}
                    showCaption
                  />
                  <PhoneScreenshot
                    src="/baji321app-game-withdraw-to-deposit-bonus.webp"
                    alt="Baji321 withdraw-to-deposit bonus offer screen"
                    title="Withdraw to Deposit Bonus"
                    width={596}
                    height={1024}
                    showCaption
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
              Step-by-Step Cash-Out Flow
            </h2>

            <ol className="space-y-8 list-none">
              <li className="bg-secondary rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 glass-card text-white rounded-full flex items-center justify-center text-xl font-bold mr-6" aria-hidden="true">1</div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-3">Log In and Open Wallet</h3>
                    <p className="text-gray-300 leading-relaxed">Launch Baji321 with your registered number and password or OTP. From Home or Profile, open Wallet to view your withdrawable balance and linked payout methods.</p>
                  </div>
                </div>
              </li>

              <li className="bg-secondary rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 glass-card text-white rounded-full flex items-center justify-center text-xl font-bold mr-6" aria-hidden="true">2</div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-3">Tap Withdraw</h3>
                    <p className="text-gray-300 leading-relaxed">Choose Withdraw to start a cash-out request. The screen shows minimum and maximum limits, available channels and any profile checks still pending.</p>
                  </div>
                </div>
              </li>

              <li className="bg-secondary rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 glass-card text-white rounded-full flex items-center justify-center text-xl font-bold mr-6" aria-hidden="true">3</div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-3">Set withdrawal password & receiving accounts</h3>
                    <p className="text-gray-300 leading-relaxed">If prompted, create your withdrawal password, then bind JazzCash, EasyPaisa or bank receiving accounts under Wallet → Withdrawal. Skip only after every required field shows as verified.</p>
                  </div>
                </div>
              </li>

              <li className="bg-secondary rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 glass-card text-white rounded-full flex items-center justify-center text-xl font-bold mr-6" aria-hidden="true">4</div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-3">Enter an Allowed Amount</h3>
                    <p className="text-gray-300 leading-relaxed">Type a value within the on-screen limits—many accounts support withdrawals from around Rs 100 upward, while bank routes may cap single requests near PKR 20,000. Confirm you are not withdrawing promo-locked balance.</p>
                  </div>
                </div>
              </li>

              <li className="bg-secondary rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 glass-card text-white rounded-full flex items-center justify-center text-xl font-bold mr-6" aria-hidden="true">5</div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-3">Select Your Payout Channel</h3>
                    <p className="text-gray-300 leading-relaxed">Pick the bound JazzCash, EasyPaisa or bank method you want this request to use. Matching names and numbers across account and payout details reduces rejection rates.</p>
                  </div>
                </div>
              </li>

              <li className="bg-secondary rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 glass-card text-white rounded-full flex items-center justify-center text-xl font-bold mr-6" aria-hidden="true">6</div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-3">Enter withdrawal password & submit</h3>
                    <p className="text-gray-300 leading-relaxed">Double-check amount, fees if shown, destination wallet or crypto address, then enter your withdrawal password to confirm. Wrong account numbers or addresses are the most common fixable mistakes.</p>
                  </div>
                </div>
              </li>

              <li className="bg-secondary rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 glass-card text-white rounded-full flex items-center justify-center text-xl font-bold mr-6" aria-hidden="true">7</div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-3">Wait for Processing</h3>
                    <p className="text-gray-300 leading-relaxed">Most wallet withdrawals process within a few hours, though some requests take up to 24 hours during peak traffic or network delays. Keep the app installed until status updates.</p>
                  </div>
                </div>
              </li>

              <li className="bg-secondary rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 glass-card text-white rounded-full flex items-center justify-center text-xl font-bold mr-6" aria-hidden="true">8</div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-3">Verify Receipt in Your Wallet</h3>
                    <p className="text-gray-300 leading-relaxed">Open JazzCash, EasyPaisa or your bank app to confirm the transfer landed. If nothing arrives after the stated window, open transaction history inside Baji321 and contact support with the request ID.</p>
                  </div>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
              Faster, Fewer Failed Payouts
            </h2>
            <div className="bg-secondary rounded-2xl shadow-xl p-8 md:p-12">
              <ul className="space-y-4">
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-accent mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-lg text-gray-300">Bind payout details early—before your first large win—so you are not rushing fields under time pressure.</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-accent mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-lg text-gray-300">Run a small test withdrawal first to confirm JazzCash or EasyPaisa routing works on your account.</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-accent mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-lg text-gray-300">Update the APK from the official source so withdrawal screens match current limits.</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-accent mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-lg text-gray-300">Complete any profile or security checks shown in the wallet area before requesting big amounts.</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-accent mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-lg text-gray-300">Contact in-app support with screenshots if a request stays pending beyond the usual window.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-secondary rounded-2xl shadow-xl p-8 md:p-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">After the Transfer Lands</h2>
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                Successful cash-outs confirm that your bound wallet or bank details are correct—save that method for future requests. Remember that promo balances may carry wagering rules before they become withdrawable, and gameplay results vary so not every session ends with a payout.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Keep transaction history handy for tax or personal records, and never share OTP codes with anyone posing as an agent or support rep outside the official in-app help paths.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
              Withdrawal Questions Answered
            </h2>
            <div className="space-y-6">
              <div className="bg-secondary rounded-xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300">
                <h3 className="text-xl font-bold text-accent mb-3">
                  What is the minimum withdrawal on Baji321?
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  Many accounts allow cash-outs from around Rs 100 upward, though exact limits appear inside the Withdraw screen and can differ by channel or profile status.
                </p>
              </div>

              <div className="bg-secondary rounded-xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300">
                <h3 className="text-xl font-bold text-accent mb-3">
                  How long do Baji321 withdrawals take?
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  Wallet payouts often complete within a few hours, with some requests taking up to 24 hours. Peak network times or incomplete profile checks can extend processing.
                </p>
              </div>

              <div className="bg-secondary rounded-xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300">
                <h3 className="text-xl font-bold text-accent mb-3">
                  What if my payout fails or stays pending?
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  Recheck bound account numbers, confirm no promo lock remains on the balance, then open in-app support with your withdrawal reference. Avoid submitting duplicate requests for the same amount.
                </p>
              </div>

              <div className="bg-secondary rounded-xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300">
                <h3 className="text-xl font-bold text-accent mb-3">
                  How do I link a bank card for withdrawals?
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  Go to Wallet → Withdrawal → Bank Card, choose your bank, then enter account number, account holder name and email. After binding, bank routes may allow larger single requests up to about PKR 20,000 depending on current app limits.
                </p>
              </div>

              <div className="bg-secondary rounded-xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300">
                <h3 className="text-xl font-bold text-accent mb-3">
                  Is there a maximum per withdrawal?
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  Bank card cash-outs often cap near PKR 20,000 per request, while JazzCash and EasyPaisa limits vary by account tier. Always read the live limits shown before you submit.
                </p>
              </div>

              <div className="bg-secondary rounded-xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300">
                <h3 className="text-xl font-bold text-accent mb-3">
                  What is the Baji321 withdrawal password?
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  A separate PIN-style code you set in Wallet security screens and re-enter when confirming cash-outs. It is not your JazzCash PIN or login OTP—store it privately like any banking password.
                </p>
              </div>

              <div className="bg-secondary rounded-xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300">
                <h3 className="text-xl font-bold text-accent mb-3">
                  Can I withdraw to crypto?
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  When convert-to-crypto appears, follow that flow instead of JazzCash. Verify wallet address and network on the live screen; we cannot recover funds sent to a wrong chain.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-secondary border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Need the App on Your Phone?
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              Install the official APK, fund your wallet, and cash out through familiar Pakistani payment paths.
            </p>
            <Link
              href={DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="download-btn inline-flex items-center px-8 py-4 text-lg"
            >
              Download Baji321 Now
            </Link>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Article",
                "@id": "https://baji321app.com.pk/withdraw-money-from-baji321-game#article",
                "headline": "Cash Out Your Baji321 Balance in Pakistan",
                "description": "Step-by-step guide to withdraw PKR from Baji321 using JazzCash, EasyPaisa and bank binding.",
                "url": "https://baji321app.com.pk/withdraw-money-from-baji321-game",
                "image": {
                  "@type": "ImageObject",
                  "url": "https://baji321app.com.pk/baji321-game-account.webp",
                  "contentUrl": "https://baji321app.com.pk/baji321-game-account.webp",
                  "width": 794,
                  "height": 1408,
                  "caption": "Baji321 account wallet with withdrawal controls",
                  ...imageObjectLicensing
                },
                "articleBody": "Baji321 withdrawals require a withdrawal password and bound receiving accounts for JazzCash, EasyPaisa, bank cards or convert-to-crypto when listed. Open Wallet, tap Withdraw, confirm limits, enter password, wait for processing, then verify receipt externally.",
                "author": { "@type": "Organization", "name": "Baji321", "url": "https://baji321app.com.pk" },
                "publisher": {
                  "@type": "Organization",
                  "name": "Baji321",
                  "logo": {
                  "@type": "ImageObject",
                  "url": "https://baji321app.com.pk/baji321-game-logo.webp",
                  ...imageObjectLicensing,
                  "creditText": "Baji321 logo"
                }
                },
                "datePublished": "2026-01-01",
                "dateModified": "2026-07-19",
                "mainEntityOfPage": { "@type": "WebPage", "@id": "https://baji321app.com.pk/withdraw-money-from-baji321-game" },
                "inLanguage": "en-US",
                "hasPart": {
                  "@type": "HowTo",
                  "@id": "https://baji321app.com.pk/withdraw-money-from-baji321-game#howto",
                  "name": "Cash Out from Baji321"
                }
              },
              {
                "@type": "HowTo",
                "@id": "https://baji321app.com.pk/withdraw-money-from-baji321-game#howto",
                "name": "Cash Out Your Baji321 Balance",
                "description": "Withdraw PKR from Baji321 using JazzCash, EasyPaisa or bank binding.",
                "url": "https://baji321app.com.pk/withdraw-money-from-baji321-game",
                "totalTime": "PT5M",
                "estimatedCost": { "@type": "MonetaryAmount", "currency": "PKR", "value": "0" },
                "step": [
                  { "@type": "HowToStep", "name": "Log In and Open Wallet", "text": "Launch Baji321 and open Wallet from Home or Profile." },
                  { "@type": "HowToStep", "name": "Tap Withdraw", "text": "Start a cash-out request and review limits shown on screen." },
                  { "@type": "HowToStep", "name": "Set withdrawal password and receiving accounts", "text": "Create withdrawal password and bind JazzCash, EasyPaisa or bank receiving accounts if required." },
                  { "@type": "HowToStep", "name": "Enter an Allowed Amount", "text": "Type a value within minimum and maximum withdrawal limits." },
                  { "@type": "HowToStep", "name": "Select Your Payout Channel", "text": "Choose JazzCash, EasyPaisa or your bound bank method." },
                  { "@type": "HowToStep", "name": "Enter withdrawal password and submit", "text": "Confirm amount and destination, enter withdrawal password, then submit the request." },
                  { "@type": "HowToStep", "name": "Wait for Processing", "text": "Allow time for the app to process—often within 24 hours." },
                  { "@type": "HowToStep", "name": "Verify Receipt in Your Wallet", "text": "Check JazzCash, EasyPaisa or your bank app for the transfer." }
                ]
              },
              {
                "@type": "FAQPage",
                "@id": "https://baji321app.com.pk/withdraw-money-from-baji321-game#faq",
                "mainEntity": [
                  { "@type": "Question", "name": "What is the minimum withdrawal on Baji321?", "acceptedAnswer": { "@type": "Answer", "text": "Many accounts allow cash-outs from around Rs 100 upward, with exact limits shown inside the Withdraw screen." } },
                  { "@type": "Question", "name": "How long do Baji321 withdrawals take?", "acceptedAnswer": { "@type": "Answer", "text": "Wallet payouts often complete within a few hours, though some requests take up to 24 hours depending on network and profile checks." } },
                  { "@type": "Question", "name": "What if my payout fails or stays pending?", "acceptedAnswer": { "@type": "Answer", "text": "Recheck bound account details, confirm promo locks are cleared, and contact in-app support with your withdrawal reference." } },
                  { "@type": "Question", "name": "How do I link a bank card for withdrawals?", "acceptedAnswer": { "@type": "Answer", "text": "Go to Wallet → Withdrawal → Bank Card, select your bank, and enter account number, name and email to bind the card." } },
                  { "@type": "Question", "name": "Is there a maximum per withdrawal?", "acceptedAnswer": { "@type": "Answer", "text": "Bank card routes often cap near PKR 20,000 per request, while JazzCash and EasyPaisa limits vary—check live limits before submitting." } },
                  { "@type": "Question", "name": "What is the Baji321 withdrawal password?", "acceptedAnswer": { "@type": "Answer", "text": "A separate code set in Wallet security that you enter to confirm cash-outs—it is not your JazzCash PIN or login OTP." } },
                  { "@type": "Question", "name": "Can I withdraw to crypto?", "acceptedAnswer": { "@type": "Answer", "text": "When convert-to-crypto is listed, follow that flow and verify wallet address and network on the live withdrawal screen." } }
                ]
              }
            ]
          }).replace(/</g, "\\u003c")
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
              { "@type": "ListItem", "position": 2, "name": "Withdraw Money from Baji321", "item": "https://baji321app.com.pk/withdraw-money-from-baji321-game" }
            ]
          })
        }}
      />
    </article>
  );
}
