'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import MobileNavigation from './MobileNavigation';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/download-baji321-game', label: 'Download' },
  { href: '/baji321-register', label: 'Register' },
  { href: '/baji321-login', label: 'Login' },
  { href: '/deposit-money-in-baji321-game', label: 'Deposit' },
  { href: '/withdraw-money-from-baji321-game', label: 'Withdraw' },
  { href: '/blog', label: 'Blog' },
];

export default function Header() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(href + '/');
  };

  return (
    <header className="header-glass py-3 px-4 md:px-8 sticky top-0 z-30">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0" aria-label="Baji321 home">
          <Image
            src="/baji321app-game-header-logo.webp"
            alt="Baji321"
            width={1024}
            height={310}
            className="h-9 md:h-11 w-auto object-contain"
            priority
            fetchPriority="high"
            sizes="(max-width: 768px) 140px, 180px"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex space-x-5 text-sm xl:text-base xl:space-x-6">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`relative font-medium transition-colors pb-1 group ${
                isActive(href)
                  ? 'text-accent'
                  : 'text-white hover:text-accent'
              }`}
            >
              {label}
              <span
                className={`absolute bottom-0 left-0 h-0.5 bg-accent rounded-full transition-all duration-300 ${
                  isActive(href) ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />
            </Link>
          ))}
        </nav>

        {/* Mobile Navigation */}
        <div className="lg:hidden">
          <MobileNavigation />
        </div>
      </div>
    </header>
  );
} 