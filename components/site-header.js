'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_LINKS = [
  { href: '/zhipin', label: 'Home' },
  { href: '/zhipin/jobs', label: 'Jobs' },
  { href: '/zhipin/companies', label: 'Companies' },
  { href: '/zhipin/chat', label: 'Chat' },
];

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="bg-brand text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center gap-8">
        <Link href="/zhipin" className="flex items-center gap-2 shrink-0">
          <span className="bg-white text-brand font-black text-lg px-2 py-0.5 rounded tracking-tight">
            BOSS
          </span>
          <span className="font-bold text-lg tracking-wide">Zhipin</span>
        </Link>

        <nav className="flex items-center gap-1 text-sm font-medium flex-1">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === '/zhipin'
                ? pathname === '/zhipin'
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-1.5 rounded transition-colors ${
                  active
                    ? 'bg-white/20 font-semibold'
                    : 'hover:bg-white/10 text-white/90'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-4 text-sm">
          <span className="hidden sm:inline text-white/80">For Employers</span>
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-semibold">
            U
          </div>
        </div>
      </div>
    </header>
  );
}
