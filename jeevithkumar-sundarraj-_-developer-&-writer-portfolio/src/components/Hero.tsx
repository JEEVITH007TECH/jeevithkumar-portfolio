import { ArrowDown, ArrowUpRight, Cpu } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="home" className="pt-28 pb-16 lg:pt-32 lg:pb-24">
      <div className="mx-auto max-w-[1180px] px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-7 py-2">
            <div>
              <p className="animate-hero-enter text-xs font-medium uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                {PROFILE.location}
              </p>

              <h1 className="animate-hero-enter [animation-delay:80ms] mt-4 font-[family-name:var(--font-display)] text-[clamp(2.5rem,5vw,4.15rem)] font-extrabold leading-[1.03] tracking-tight text-[var(--text-primary)]">
                {PROFILE.fullName}
              </h1>

              <div className="animate-hero-enter [animation-delay:160ms] mt-5 font-[family-name:var(--font-display)] text-xl font-bold leading-snug text-[var(--text-secondary)] sm:text-2xl lg:text-[1.7rem]">
                <span>Aspiring Mechatronics Engineer &amp;</span>
                <span className="mt-1 block overflow-hidden text-[var(--accent)]">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={PROFILE.roles[roleIndex]}
                      initial={{ opacity: 0, x: 48 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -48 }}
                      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                      className="block"
                    >
                      {PROFILE.roles[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </div>

              <p className="animate-hero-enter [animation-delay:240ms] mt-6 max-w-[60ch] text-base leading-[1.7] text-[var(--text-secondary)]">
                {PROFILE.heroBio}
              </p>
            </div>

            <div className="animate-hero-enter [animation-delay:320ms] mt-10 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[#0E1012] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#D17D1A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                Let&apos;s Talk
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#3B424B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                LinkedIn
                <ArrowUpRight className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#3B424B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                GitHub
                <ArrowUpRight className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="animate-hero-enter [animation-delay:140ms] relative lg:col-span-5">
            <div className="relative h-full min-h-[380px] lg:min-h-[460px] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              {!imgError ? (
                <img
                  src={PROFILE.heroImage}
                  alt="Mechatronics engineering workspace with robotic actuator and code terminal"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-[var(--bg-surface)] p-8 text-center">
                  <Cpu className="h-12 w-12 text-[var(--text-secondary)]" aria-hidden="true" />
                  <p className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--text-primary)]">
                    {PROFILE.fullName}
                  </p>
                  <p className="text-sm text-[var(--text-secondary)]">
                    Mechatronics Engineering · Software · Technical Writing
                  </p>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E1012]/90 via-[#0E1012]/20 to-transparent"
              />

              <div className="absolute bottom-5 left-5 right-24">
                <p className="text-xs font-medium text-[var(--text-primary)]">
                  Sri Krishna College of Engineering and Technology
                </p>
              </div>

              <a
                href="#work"
                aria-label="Explore experience and works"
                className="group absolute bottom-4 right-4 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent)] text-[#0E1012] transition-colors duration-150 hover:bg-[#D17D1A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <ArrowDown
                  className="h-5 w-5 transition-transform duration-150 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
