import { Metadata } from 'next';
import Link from 'next/link';
import { imageObjectLicensing } from '@/lib/schemaImageLicensing';
import { DOWNLOAD_URL } from '@/content/home';
import PhoneScreenshot from '@/components/PhoneScreenshot';

export const metadata: Metadata = {
  title: 'Deposit Money in Baji321 with JazzCash & EasyPaisa',
  description: 'Deposit money in Baji321 with JazzCash, EasyPaisa, online wallet channels or USDT/crypto transfer screens. Step-by-step Pakistan deposit guide with promo checks.',
  keywords: 'deposit money Baji321, JazzCash Baji321, EasyPaisa Baji321, USDT deposit Baji321, crypto transfer Baji321, online wallet deposit',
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
    title: 'Deposit Money in Baji321 with JazzCash & EasyPaisa',
    description: 'Fund your Baji321 wallet with JazzCash, EasyPaisa, online wallet methods or USDT/crypto transfer in Pakistan.',
    url: 'https://baji321app.com.pk/deposit-money-in-baji321-game',
    siteName: 'Baji321',
    type: 'article',
    images: [
      {
        url: 'https://baji321app.com.pk/baji321-game-deposit-money.webp',
        width: 796,
        height: 1406,
        alt: 'Baji321 deposit screen with JazzCash and EasyPaisa options',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Top Up Baji321 Wallet with JazzCash & EasyPaisa',
    description: 'Fund your Baji321 wallet with JazzCash and EasyPaisa using our complete Pakistani deposit guide.',
    images: ['https://baji321app.com.pk/baji321-game-deposit-money.webp'],
  },
  alternates: {
    canonical: 'https://baji321app.com.pk/deposit-money-in-baji321-game',
  },
};

export default function DepositMoneyPage() {
  return (
    <article className="min-h-screen bg-primary" itemScope itemType="https://schema.org/Article">
      <section className="relative py-12 md:py-20 bg-secondary border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Deposit Money in Baji321 with JazzCash &amp; EasyPaisa
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8">
              JazzCash, EasyPaisa, online wallet rails and USDT/crypto transfer flows explained step by step
            </p>
            <Link
              href={DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="download-btn inline-flex items-center px-8 py-4 text-lg"
            >
              Download & Deposit Now
            </Link>
            <PhoneScreenshot
              src="/baji321app-game-deposit-online-methods-green.webp"
              alt="Baji321 deposit screen listing JazzCash, EasyPaisa and online wallet methods"
              title="Baji321 online deposit methods for Pakistan"
              width={796}
              height={1406}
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
                <Link href="/" className="text-accent hover:underline font-semibold">Baji321</Link> uses a real PKR wallet, so Aviator, slots, cards and mini games need a funded balance before you bet. If the app is not installed yet, use the <Link href="/download-baji321-game" className="text-accent hover:underline font-semibold">Baji321 APK download guide</Link> or <a href={DOWNLOAD_URL} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline font-semibold">Download Now</a>, then <Link href="/baji321-register" className="text-accent hover:underline font-semibold">register a Baji321 account</Link> or <Link href="/baji321-login" className="text-accent hover:underline font-semibold">login to Baji321</Link> before you open Deposit from the bottom bar or wallet area. Most Pakistani accounts see JazzCash and EasyPaisa first; others list scan-with-wallet or online wallet tiles when standard rails are busy.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Crypto-minded players can switch to USDT transfer screens that show network choice, amount and copy-paste address fields—complete the transfer only after you verify the address on-screen. Deposits usually refresh within minutes when payer details match. Check Promo before you recharge for first-deposit extras, lucky draw entries and deposit promotion lists. When you cash out, follow our <Link href="/withdraw-money-from-baji321-game" className="text-accent hover:underline font-semibold">withdraw money from Baji321</Link> guide, including withdrawal password and receiving-account steps.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-6 text-white">
              Deposit channels you may see
            </h2>
            <p className="text-center text-gray-300 max-w-3xl mx-auto mb-10">
              Labels change by account and APK build—always read the live Deposit screen before you send money.
            </p>
            <div className="grid gap-8 md:grid-cols-2">
              <div className="bg-secondary rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-accent mb-3">JazzCash & EasyPaisa</h3>
                <p className="text-gray-300 mb-4">
                  Pick your mobile wallet, choose a preset PKR amount, enter the payer number, then approve the prompt inside JazzCash or EasyPaisa. This path is familiar for most Pakistani users funding Aviator or slots sessions.
                </p>
                <PhoneScreenshot
                  src="/baji321-game-deposit-money.webp"
                  alt="Baji321 deposit with JazzCash and EasyPaisa options"
                  title="JazzCash and EasyPaisa deposit in Baji321"
                  width={796}
                  height={1406}
                  className="mt-4"
                />
              </div>
              <div className="bg-secondary rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-accent mb-3">Online wallet & scan methods</h3>
                <p className="text-gray-300 mb-4">
                  Online wallet tiles may show bonus badges or alternate rails when JazzCash or EasyPaisa queues spike. Follow on-screen QR or deep-link steps and keep the app open until your PKR balance updates.
                </p>
                <PhoneScreenshot
                  src="/baji321app-game-deposit-online-methods.webp"
                  alt="Baji321 online wallet deposit method list"
                  title="Baji321 online wallet deposit options"
                  width={796}
                  height={1406}
                  className="mt-4"
                />
              </div>
              <div className="bg-secondary rounded-xl shadow-lg p-6 md:col-span-2">
                <h3 className="text-xl font-bold text-accent mb-3">USDT & crypto transfer</h3>
                <p className="text-gray-300 mb-4">
                  Switch to crypto deposit when USDT or ERC-20 style transfers are listed. Copy the wallet address carefully, send only the supported token on the shown network, and keep your exchange receipt until the in-app balance credits. VIP tier hints may appear on some crypto deposit promos—treat them as in-app offers, not guaranteed returns.
                </p>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  <PhoneScreenshot
                    src="/baji321app-game-deposit-crypto-usdt-green.webp"
                    alt="Baji321 USDT crypto deposit screen with transfer details"
                    title="USDT Deposit"
                    width={596}
                    height={1024}
                    showCaption
                  />
                  <PhoneScreenshot
                    src="/baji321app-game-deposit-crypto-transfer.webp"
                    alt="Baji321 crypto transfer confirmation with address and amount"
                    title="Crypto Transfer"
                    width={596}
                    height={1024}
                    showCaption
                  />
                  <PhoneScreenshot
                    src="/baji321app-game-deposit-crypto-usdt.webp"
                    alt="Baji321 USDT deposit channel details"
                    title="USDT Channel"
                    width={966}
                    height={1672}
                    showCaption
                  />
                  <PhoneScreenshot
                    src="/baji321app-game-deposit-crypto-erc20.webp"
                    alt="Baji321 ERC20 crypto deposit screen"
                    title="ERC20 Deposit"
                    width={966}
                    height={1672}
                    showCaption
                  />
                  <PhoneScreenshot
                    src="/baji321app-game-deposit-crypto-vip-tiers.webp"
                    alt="Baji321 crypto deposit VIP tier bonuses"
                    title="Crypto VIP Tiers"
                    width={966}
                    height={1672}
                    showCaption
                  />
                  <PhoneScreenshot
                    src="/baji321app-game-deposit-promotions-list.webp"
                    alt="Baji321 deposit promotions list with bonus offers"
                    title="Deposit Promotions"
                    width={966}
                    height={1672}
                    showCaption
                  />
                  <PhoneScreenshot
                    src="/baji321app-game-first-deposit-extra-reward-green.webp"
                    alt="Baji321 first deposit extra reward offer"
                    title="First Deposit Reward"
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
              Wallet Top-Up Walkthrough
            </h2>

            <ol className="space-y-8 list-none">
              <li className="bg-secondary rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 glass-card text-white rounded-full flex items-center justify-center text-xl font-bold mr-6" aria-hidden="true">1</div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-3">Sign In on a Stable Connection</h3>
                    <p className="text-gray-300 leading-relaxed">Open Baji321 on Android and log in with the mobile number tied to your account. A steady 4G or Wi-Fi link reduces failed payment screens during checkout.</p>
                  </div>
                </div>
              </li>

              <li className="bg-secondary rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 glass-card text-white rounded-full flex items-center justify-center text-xl font-bold mr-6" aria-hidden="true">2</div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-3">Open Wallet or Deposit</h3>
                    <p className="text-gray-300 leading-relaxed">From Home or Profile, tap Wallet or Deposit. The screen lists preset PKR amounts, bonus badges and the payment channels available for your account region.</p>
                  </div>
                </div>
              </li>

              <li className="bg-secondary rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 glass-card text-white rounded-full flex items-center justify-center text-xl font-bold mr-6" aria-hidden="true">3</div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-3">Pick JazzCash, EasyPaisa, online wallet or USDT</h3>
                    <p className="text-gray-300 leading-relaxed">Select the channel you will really pay from. For crypto, open the USDT or transfer screen, confirm network and address, then send only after you match the amount shown in-app.</p>
                  </div>
                </div>
              </li>

              <li className="bg-secondary rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 glass-card text-white rounded-full flex items-center justify-center text-xl font-bold mr-6" aria-hidden="true">4</div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-3">Choose a Preset or Custom Amount</h3>
                    <p className="text-gray-300 leading-relaxed">Tap a preset like Rs 200, Rs 500 or Rs 1000, or enter a custom value within the on-screen minimum and maximum. Only deposit money you can afford to lose while learning table rules.</p>
                  </div>
                </div>
              </li>

              <li className="bg-secondary rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 glass-card text-white rounded-full flex items-center justify-center text-xl font-bold mr-6" aria-hidden="true">5</div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-3">Enter the Payer Mobile Number</h3>
                    <p className="text-gray-300 leading-relaxed">Type the JazzCash or EasyPaisa number that will send the payment. It should match the wallet you control—mismatched payer details are a common reason credits fail to appear.</p>
                  </div>
                </div>
              </li>

              <li className="bg-secondary rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 glass-card text-white rounded-full flex items-center justify-center text-xl font-bold mr-6" aria-hidden="true">6</div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-3">Confirm Inside Your Wallet App</h3>
                    <p className="text-gray-300 leading-relaxed">Submit the deposit request in Baji321, then approve the payment prompt inside JazzCash or EasyPaisa. Double-check the amount before you authorize the transfer.</p>
                  </div>
                </div>
              </li>

              <li className="bg-secondary rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 glass-card text-white rounded-full flex items-center justify-center text-xl font-bold mr-6" aria-hidden="true">7</div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-3">Wait for Balance Refresh</h3>
                    <p className="text-gray-300 leading-relaxed">Most deposits land within minutes. If the balance stays unchanged, reopen Wallet history or contact in-app support with your transaction reference instead of sending the same payment twice.</p>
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
              Safer Deposits for New Players
            </h2>
            <div className="bg-secondary rounded-2xl shadow-xl p-8 md:p-12">
              <ul className="space-y-4">
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-accent mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-lg text-gray-300">Fund only from a wallet registered in your name.</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-accent mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-lg text-gray-300">Read Promo timers before a large recharge so you do not miss rebate windows.</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-accent mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-lg text-gray-300">Never share OTP codes, wallet PINs or account passwords with anyone claiming to be support.</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-accent mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-lg text-gray-300">Start with a small test deposit until you trust the balance refresh speed on your network.</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-accent mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-lg text-gray-300">Set a daily PKR limit and stop when you reach it—results vary and balances can go down.</span>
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
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Before You Join a Table</h2>
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                A successful deposit only starts the session—you still need to pick stake sizes that match your comfort level. Open lower-limit rooms first, confirm the balance updated, then explore Promo offers that may require minimum deposit amounts before rewards unlock.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Keep screenshots of failed payments when support asks for proof, and update the APK from the same trusted source so deposit screens stay current with JazzCash and EasyPaisa routing changes.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
              Deposit Questions Answered
            </h2>
            <div className="space-y-6">
              <div className="bg-secondary rounded-xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300">
                <h3 className="text-xl font-bold text-accent mb-3">
                  Which wallets can I use to fund Baji321?
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  Most Pakistani accounts see JazzCash and EasyPaisa plus online wallet tiles. USDT or crypto transfer appears on some profiles when enabled—always use the address copied from the current Deposit screen.
                </p>
              </div>

              <div className="bg-secondary rounded-xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300">
                <h3 className="text-xl font-bold text-accent mb-3">
                  Can I deposit with USDT or crypto?
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  When listed, open the crypto transfer flow, verify token and network, send from a wallet you control, and wait for the in-app PKR balance to refresh. Never send crypto to an address from a screenshot or chat—only from the live app screen.
                </p>
              </div>

              <div className="bg-secondary rounded-xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300">
                <h3 className="text-xl font-bold text-accent mb-3">
                  Why did my deposit not show up?
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  Check that the payer mobile number matches your wallet, the payment was approved inside JazzCash or EasyPaisa, and your network stayed online until the balance refreshed. Contact in-app support with your reference if it still pending after several minutes.
                </p>
              </div>

              <div className="bg-secondary rounded-xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300">
                <h3 className="text-xl font-bold text-accent mb-3">
                  Is it safe to add PKR through the app?
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  Deposits go through familiar local wallet flows when you use the official APK and your own accounts. Protect OTPs and passwords, and only play with money you can afford to lose.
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
              Ready to Fund Your Wallet?
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              Install the official APK, complete a quick top-up, and explore the lobby at your own pace.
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
                "@id": "https://baji321app.com.pk/deposit-money-in-baji321-game#article",
                "headline": "Top Up Your Baji321 Wallet in Pakistan",
                "description": "Step-by-step guide to fund your Baji321 wallet with JazzCash, EasyPaisa, online wallet or USDT/crypto transfer in Pakistan.",
                "url": "https://baji321app.com.pk/deposit-money-in-baji321-game",
                "image": {
                  "@type": "ImageObject",
                  "url": "https://baji321app.com.pk/baji321-game-deposit-money.webp",
                  "contentUrl": "https://baji321app.com.pk/baji321-game-deposit-money.webp",
                  "width": 796,
                  "height": 1406,
                  "caption": "Baji321 deposit screen with JazzCash and EasyPaisa options",
                  ...imageObjectLicensing
                },
                "articleBody": "Baji321 uses a real PKR wallet funded through JazzCash, EasyPaisa, online wallet methods or USDT/crypto transfer when listed. Open Deposit, pick a channel and amount, complete wallet or crypto steps, then wait for the balance refresh before playing Aviator, slots or cards.",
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
                "mainEntityOfPage": { "@type": "WebPage", "@id": "https://baji321app.com.pk/deposit-money-in-baji321-game" },
                "inLanguage": "en-US",
                "hasPart": {
                  "@type": "HowTo",
                  "@id": "https://baji321app.com.pk/deposit-money-in-baji321-game#howto",
                  "name": "Top Up Baji321 Wallet"
                }
              },
              {
                "@type": "HowTo",
                "@id": "https://baji321app.com.pk/deposit-money-in-baji321-game#howto",
                "name": "Top Up Your Baji321 Wallet",
                "description": "Fund Baji321 with JazzCash, EasyPaisa, online wallet or USDT in Pakistan",
                "url": "https://baji321app.com.pk/deposit-money-in-baji321-game",
                "totalTime": "PT3M",
                "estimatedCost": { "@type": "MonetaryAmount", "currency": "PKR", "value": "200" },
                "step": [
                  { "@type": "HowToStep", "name": "Sign In on a Stable Connection", "text": "Open Baji321 on Android and log in with your registered mobile number." },
                  { "@type": "HowToStep", "name": "Open Wallet or Deposit", "text": "Tap Wallet or Deposit from Home or Profile to view amounts and channels." },
                  { "@type": "HowToStep", "name": "Pick JazzCash, EasyPaisa, online wallet or USDT", "text": "Select the deposit channel shown for your account and verify crypto address if using USDT." },
                  { "@type": "HowToStep", "name": "Choose a Preset or Custom Amount", "text": "Pick a preset PKR value or enter a custom amount within app limits." },
                  { "@type": "HowToStep", "name": "Enter the Payer Mobile Number", "text": "Type the JazzCash or EasyPaisa number that will pay the deposit." },
                  { "@type": "HowToStep", "name": "Confirm Inside Your Wallet App", "text": "Approve the payment request inside JazzCash or EasyPaisa." },
                  { "@type": "HowToStep", "name": "Wait for Balance Refresh", "text": "Wait for the in-app balance to update before joining tables." }
                ]
              },
              {
                "@type": "FAQPage",
                "@id": "https://baji321app.com.pk/deposit-money-in-baji321-game#faq",
                "mainEntity": [
                  { "@type": "Question", "name": "Which wallets can I use to fund Baji321?", "acceptedAnswer": { "@type": "Answer", "text": "Most Pakistani accounts see JazzCash and EasyPaisa plus online wallet methods; some profiles also list USDT or crypto transfer when enabled in the Deposit screen." } },
                  { "@type": "Question", "name": "Can I deposit with USDT or crypto?", "acceptedAnswer": { "@type": "Answer", "text": "When the crypto transfer option appears, verify token, network and address in the live app before sending, then wait for the PKR balance to refresh." } },
                  { "@type": "Question", "name": "Why did my deposit not show up?", "acceptedAnswer": { "@type": "Answer", "text": "Verify the payer number, confirm approval inside your wallet app, and check your network. Contact in-app support with your reference if the balance stays unchanged." } },
                  { "@type": "Question", "name": "Is it safe to add PKR through the app?", "acceptedAnswer": { "@type": "Answer", "text": "Use the official APK and your own wallet accounts, protect OTPs and passwords, and only deposit money you can afford to lose." } }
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
              { "@type": "ListItem", "position": 2, "name": "Deposit Money in Baji321", "item": "https://baji321app.com.pk/deposit-money-in-baji321-game" }
            ]
          })
        }}
      />
    </article>
  );
}
