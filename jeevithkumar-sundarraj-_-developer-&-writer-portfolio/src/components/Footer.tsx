import { ArrowUp, Globe } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

export function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <footer className="border-t border-[var(--border-subtle)] py-12">
        <div className="mx-auto max-w-[1180px] px-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between pb-8 border-b border-[var(--border-subtle)]">
            <p className="max-w-xl font-[family-name:var(--font-display)] text-lg font-semibold leading-snug text-[var(--text-secondary)]">
              <strong className="font-bold text-[var(--text-primary)]">{PROFILE.fullName}</strong>{' '}
              — building reliable C++ and Python software, web interfaces, and technical writing.
            </p>

            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-sm text-[var(--text-secondary)]">
              <a href="#work" className="hover:text-[var(--text-primary)] hover:underline">
                Experience
              </a>
              <a href="#services" className="hover:text-[var(--text-primary)] hover:underline">
                Services
              </a>
              <a href="#skills" className="hover:text-[var(--text-primary)] hover:underline">
                Skills
              </a>
              <a href="#certifications" className="hover:text-[var(--text-primary)] hover:underline">
                Certifications
              </a>
            </nav>
          </div>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs text-[var(--text-secondary)]">
            <p>
              &copy; 2025–2026 <strong className="font-semibold text-[var(--text-primary)]">{PROFILE.fullName}</strong> · All Rights Reserved
            </p>

            <div className="flex items-center gap-5">
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--text-primary)] hover:underline"
              >
                LinkedIn
              </a>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--text-primary)] hover:underline"
              >
                GitHub
              </a>
              <a href={`mailto:${PROFILE.email}`} className="hover:text-[var(--text-primary)] hover:underline">
                Email
              </a>
              <a
                href={PROFILE.links.previousPortfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--text-primary)] hover:underline"
              >
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                Archive
              </a>
            </div>
          </div>
        </div>
      </footer>

      {showScrollTop && (
        <a
          href="#home"
          aria-label="Scroll back to top"
          className="fixed right-6 bottom-6 z-40 flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--accent)] text-[#0E1012] transition-colors duration-150 hover:bg-[#D17D1A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </a>
      )}
    </>
  );
}
