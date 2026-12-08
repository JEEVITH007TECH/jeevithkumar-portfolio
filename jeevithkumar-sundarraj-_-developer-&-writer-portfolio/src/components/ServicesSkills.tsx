import { ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import {
  CODING_SKILLS,
  HIGHLIGHTS,
  INDUSTRIAL_SKILLS,
  PROFESSIONAL_SKILLS,
  PROFILE,
  SERVICES,
} from '../data/portfolioData';

export function ServicesSkills() {
  const [openServiceId, setOpenServiceId] = useState<string>(SERVICES[0].id);

  const toggleService = (id: string) => {
    setOpenServiceId((prev) => (prev === id ? '' : id));
  };

  return (
    <>
      {/* Services Accordion Section */}
      <section id="services" className="border-t border-[var(--border-subtle)] py-20 lg:py-24">
        <div className="mx-auto max-w-[1180px] px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                Capabilities
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                My Services
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                Practical engineering and technical communication services grounded in C++, Python, responsive web development, and SEO-informed writing.
              </p>
            </div>

            <div className="lg:col-span-8 space-y-4">
              {SERVICES.map((service) => {
                const isOpen = openServiceId === service.id;
                return (
                  <article
                    key={service.id}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-colors duration-150 hover:border-[#3B424B]"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleService(service.id)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-[family-name:var(--font-mono)] text-xs font-medium tabular-nums text-[var(--text-secondary)]">
                          {service.index}.
                        </span>
                        <span className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)] sm:text-xl">
                          {service.title}
                        </span>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[var(--text-secondary)] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div className="border-t border-[var(--border-subtle)] px-6 pt-4 pb-6">
                        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                          {service.description}
                        </p>
                        <p className="mt-4 text-xs font-medium text-[var(--text-primary)]">
                          {service.capabilities.join(' · ')}
                        </p>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="border-t border-[var(--border-subtle)] py-20 lg:py-24">
        <div className="mx-auto max-w-[1180px] px-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                Proficiency
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                My Skills
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                Combining industrial plant and mechatronics skills from Steel Authority of India Limited with software programming and technical communication.
              </p>
            </div>

            <a
              href={PROFILE.links.linkedinCertifications}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-2.5 text-xs font-semibold text-[var(--text-primary)] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#3B424B] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
            >
              View LinkedIn Certifications
              <ArrowUpRight className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
            </a>
          </div>

          {/* Industrial & Mechatronics Skills (Mentioned First) */}
          <div className="mt-10 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[var(--border-subtle)]">
              <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--text-primary)]">
                Industrial &amp; Mechatronics Skills
              </h3>
              <span className="text-xs text-[var(--text-secondary)]">
                Steel Authority of India Limited · Salem
              </span>
            </div>

            <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
              {INDUSTRIAL_SKILLS.map((skill) => (
                <li
                  key={skill.name}
                  className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3.5"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Check
                      className="h-4 w-4 shrink-0 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span className="truncate text-sm font-medium text-[var(--text-primary)]">
                      {skill.name}
                    </span>
                  </div>
                  <span className="text-xs text-[var(--text-secondary)] whitespace-nowrap shrink-0">
                    {skill.context}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {/* Coding Skills */}
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
              <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--text-primary)]">
                Coding Skills
              </h3>
              <ul className="mt-6 space-y-5">
                {CODING_SKILLS.map((skill) => (
                  <li key={skill.name}>
                    <div className="flex items-baseline justify-between text-sm">
                      <span className="font-medium text-[var(--text-primary)]">
                        {skill.name}
                      </span>
                      <span className="font-[family-name:var(--font-mono)] text-xs tabular-nums text-[var(--text-secondary)]">
                        {skill.label}
                      </span>
                    </div>
                    <div
                      aria-hidden="true"
                      className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[var(--border-subtle)]"
                    >
                      <div
                        className="h-full rounded-full bg-[var(--accent)]"
                        style={{ width: `${skill.percent}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Professional Skills */}
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
              <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--text-primary)]">
                Professional Skills
              </h3>
              <ul className="mt-6 space-y-5">
                {PROFESSIONAL_SKILLS.map((skill) => (
                  <li key={skill.name}>
                    <div className="flex items-baseline justify-between text-sm">
                      <span className="font-medium text-[var(--text-primary)]">
                        {skill.name}
                      </span>
                      <span className="font-[family-name:var(--font-mono)] text-xs tabular-nums text-[var(--text-secondary)]">
                        {skill.label}
                      </span>
                    </div>
                    <div
                      aria-hidden="true"
                      className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[var(--border-subtle)]"
                    >
                      <div
                        className="h-full rounded-full bg-[var(--accent)]"
                        style={{ width: `${skill.percent}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Key Highlights Marquee Ribbon */}
      <section aria-label="Key career highlights" className="border-t border-[var(--border-subtle)] py-16 overflow-hidden">
        <div className="mx-auto max-w-[1180px] px-6 mb-8">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--text-secondary)]">
            Key Highlights
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--text-primary)]">
            Selected Milestones
          </h2>
        </div>

        <div className="animate-marquee gap-5 px-6">
          {[...HIGHLIGHTS, ...HIGHLIGHTS].map((card, index) => (
            <article
              key={`${card.id}-${index}`}
              className="w-[320px] shrink-0 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors duration-150 hover:border-[#3B424B]"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[var(--accent)]">{card.tag}</span>
                <span className="font-[family-name:var(--font-mono)] tabular-nums text-[var(--text-secondary)]">
                  {card.year}
                </span>
              </div>
              <h3 className="mt-3 font-[family-name:var(--font-display)] text-base font-bold text-[var(--text-primary)]">
                {card.organization}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {card.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
