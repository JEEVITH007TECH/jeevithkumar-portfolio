import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

const BRAND_WORDMARK = 'Jeevithkumar';
const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

const NAV_LINKS = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Experience', href: '#work', id: 'work' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Certifications', href: '#certifications', id: 'certifications' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [displayWordmark, setDisplayWordmark] = useState(BRAND_WORDMARK);
  const scrambleTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);

      const sections = ['home', 'about', 'work', 'services', 'skills', 'certifications', 'contact'];
      const scrollPos = window.scrollY + 140;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    return () => {
      if (scrambleTimerRef.current !== null) {
        window.clearInterval(scrambleTimerRef.current);
      }
    };
  }, []);

  const triggerScramble = () => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    if (scrambleTimerRef.current !== null) {
      window.clearInterval(scrambleTimerRef.current);
    }

    const totalFrames = 22;
    const intervalMs = 55;
    let frame = 0;

    scrambleTimerRef.current = window.setInterval(() => {
      frame += 1;
      const lockedCount = Math.max(
        1,
        Math.floor((frame / totalFrames) * BRAND_WORDMARK.length)
      );

      const nextText = BRAND_WORDMARK.split('')
        .map((char, index) => {
          if (index < lockedCount) return char;
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        })
        .join('');

      setDisplayWordmark(nextText);

      if (frame >= totalFrames) {
        if (scrambleTimerRef.current !== null) {
          window.clearInterval(scrambleTimerRef.current);
          scrambleTimerRef.current = null;
        }
        setDisplayWordmark(BRAND_WORDMARK);
      }
    }, intervalMs);
  };

  const handleBrandClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 pointer-events-none">
      <div
        className={`pointer-events-auto mx-auto transition-all duration-500 ${
          scrolled
            ? 'mt-3 max-w-[1120px] rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5'
            : 'max-w-full border-b border-[var(--border-subtle)] bg-[var(--bg-base)] px-6'
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between gap-8 transition-all duration-500 ${
            scrolled ? 'h-14 max-w-[1120px]' : 'h-16 max-w-[1180px]'
          }`}
        >
          {/* Left Zone: Monogram + Wordmark */}
          <a
            href="#home"
            onClick={handleBrandClick}
            onMouseEnter={triggerScramble}
            className="group inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            <svg
              width="30"
              height="30"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect
                x="1.5"
                y="1.5"
                width="29"
                height="29"
                rx="7"
                fill="var(--bg-surface)"
                stroke="var(--border-subtle)"
                strokeWidth="1.5"
              />
              <path
                d="M11.5 10V18.5C11.5 20.433 10.1569 22 8.5 22C7.8 22 7.2 21.75 6.8 21.35"
                stroke="var(--text-primary)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M16.5 10H20C22.4853 10 24.5 12.0147 24.5 14.5V17.5C24.5 19.9853 22.4853 22 20 22H16.5V10Z"
                stroke="var(--text-primary)"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>

            <span className="flex items-baseline gap-0.5">
              <span className="font-[family-name:var(--font-display)] text-base font-bold tracking-tight text-[var(--text-primary)]">
                {displayWordmark}
              </span>
              <span className="font-[family-name:var(--font-mono)] text-xs font-medium text-[var(--text-secondary)]">
                .dev
              </span>
            </span>
          </a>

          {/* Center Zone: Clean single-line navigation links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] ${
                    isActive
                      ? 'text-[var(--accent)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-px bg-[var(--accent)] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right Zone: Primary CTA + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="hidden md:inline-flex items-center justify-center rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[#0E1012] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#D17D1A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              Let&apos;s Talk
            </a>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[#3B424B] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="pointer-events-auto md:hidden mx-4 mt-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-5">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex min-h-[44px] items-center text-base font-medium hover:text-[var(--accent)] ${
                  activeId === item.id ? 'text-[var(--accent)]' : 'text-[var(--text-primary)]'
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[#0E1012] hover:bg-[#D17D1A]"
            >
              Let&apos;s Talk
            </a>
          </nav>
          <p className="mt-4 border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--text-secondary)]">
            {PROFILE.fullName} · {PROFILE.shortLocation}
          </p>
        </div>
      )}
    </header>
  );
}
