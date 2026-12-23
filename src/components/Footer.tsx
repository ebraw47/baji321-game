import Link from 'next/link';
import { DOWNLOAD_URL } from '@/content/home';

export default function Footer() {
  return (
    <footer className="footer-glass text-white pt-8 pb-2 px-4 md:px-8 relative z-20">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Column */}
          <div>
            <h2 className="text-xl font-bold text-accent mb-4">Baji321</h2>
            <p className="text-sm text-gray-300 mb-4">
              Baji321 is a Pakistan Android gaming guide for Aviator, slots, cards and mini games. Deposit with JazzCash, EasyPaisa or listed USDT channels and withdraw after verified play.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/share/1BzcSyaXZo/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <svg className="w-5 h-5 text-gray-400 hover:text-accent transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.77,7.46H14.5v-1.9c0-0.9,0.6-1.1,1-1.1h3V0.13H14.5c-4.1,0-5,2.9-5,4.8v2.5H6v4.5h3.5V22h5V11.96h3.35L18.77,7.46z" />
                </svg>
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h2 className="text-lg font-semibold mb-4 text-accent">Quick Links</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-gray-300 hover:text-accent transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/download-baji321-game" className="text-gray-300 hover:text-accent transition-colors">
                  Download
                </Link>
              </li>
              <li>
                <Link href="/baji321-register" className="text-gray-300 hover:text-accent transition-colors">
                  Register
                </Link>
              </li>
              <li>
                <Link href="/baji321-login" className="text-gray-300 hover:text-accent transition-colors">
                  Login
                </Link>
              </li>
              <li>
                <Link href="/baji321-game-for-pc" className="text-gray-300 hover:text-accent transition-colors">
                  PC Version
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-300 hover:text-accent transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/about-us" className="text-gray-300 hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="text-gray-300 hover:text-accent transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h2 className="text-lg font-semibold mb-4 text-accent">Resources</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/deposit-money-in-baji321-game" className="text-gray-300 hover:text-accent transition-colors">
                  Deposit Guide
                </Link>
              </li>
              <li>
                <Link href="/withdraw-money-from-baji321-game" className="text-gray-300 hover:text-accent transition-colors">
                  Withdraw Guide
                </Link>
              </li>
              <li>
                <Link href="/blog/baji321-apk-download-install-guide" className="text-gray-300 hover:text-accent transition-colors">
                  APK Install Guide
                </Link>
              </li>
              <li>
                <Link href="/baji321-register" className="text-gray-300 hover:text-accent transition-colors">
                  Register Guide
                </Link>
              </li>
              <li>
                <Link href="/baji321-login" className="text-gray-300 hover:text-accent transition-colors">
                  Login Guide
                </Link>
              </li>
              <li>
                <Link href="/blog/is-baji321-safe-pakistan" className="text-gray-300 hover:text-accent transition-colors">
                  Safety Guide
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-gray-300 hover:text-accent transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="text-gray-300 hover:text-accent transition-colors">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Download */}
          <div>
            <h2 className="text-lg font-semibold mb-4 text-accent">Download App</h2>
            <p className="text-sm text-gray-300 mb-4">
              Download Baji321 on Android for Aviator, slots, cards, bonuses and local-wallet cash play.
            </p>
            <a 
              href={DOWNLOAD_URL}
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="Download Baji321 app for Android"
              className="download-btn inline-flex items-center gap-2 px-6 py-3"
            >
              <span>DOWNLOAD NOW</span>
              <span className="download-icon inline-flex rounded-full p-2">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
                </svg>
              </span>
            </a>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-4 pb-3 text-center text-sm text-gray-400">
          <p className="mb-0">
            © 2026 baji321app.com.pk · Independent guide · Adults 18+ only ·{" "}
            <Link href="/disclaimer" className="hover:text-accent">
              Disclaimer
            </Link>{" "}
            ·{" "}
            <Link href="/" className="hover:text-accent">
              baji321app.com.pk
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
} 