import { ArrowUpRight, Mail } from 'lucide-react';
import { EDUCATION, PROFILE } from '../data/portfolioData';

export function AboutEducation() {
  const handleScrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      const nameInput = document.getElementById('contact_name');
      if (nameInput instanceof HTMLInputElement) {
        nameInput.focus({ preventScroll: true });
      }
    }, 450);
  };

  return (
    <section id="about" className="border-t border-[var(--border-subtle)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1180px] px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Narrative */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--text-secondary)]">
              About &amp; Background
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold leading-snug text-[var(--text-primary)] sm:text-3xl">
              {PROFILE.aboutHeadline}
            </h2>
            <p className="mt-5 text-base leading-[1.75] text-[var(--text-secondary)]">
              {PROFILE.aboutBio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleScrollToContact}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[#0E1012] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#D17D1A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contact Me
              </button>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#3B424B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                {PROFILE.email}
              </a>

              <a
                href={PROFILE.links.linkedinCertifications}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#3B424B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                Certifications
                <ArrowUpRight className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Education Monograph Card */}
          <div className="lg:col-span-7 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
            <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-[var(--border-subtle)]">
              <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--text-primary)]">
                Education
              </h3>
              <span className="text-xs font-medium text-[var(--text-secondary)]">
                Coimbatore &amp; Salem, India
              </span>
            </div>

            <ol className="divide-y divide-[var(--border-subtle)]">
              {EDUCATION.map((item, idx) => (
                <li key={item.id} className="py-6 first:pt-6 last:pb-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                    <span className="font-[family-name:var(--font-mono)] tabular-nums font-medium text-[var(--text-primary)]">
                      0{idx + 1}
                    </span>
                    <span className="text-[var(--border-subtle)]" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-[family-name:var(--font-mono)] tabular-nums text-[var(--text-secondary)]">
                      {item.period}
                    </span>
                  </div>

                  <h4 className="mt-2 font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
                    {item.degree}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                    {item.institution}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
