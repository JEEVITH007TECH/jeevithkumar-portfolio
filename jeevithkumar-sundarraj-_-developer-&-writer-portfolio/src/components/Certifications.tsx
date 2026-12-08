import { ArrowUpRight, Award } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { CertificationEntry } from '../types/portfolio';

interface CertificationsProps {
  certifications: CertificationEntry[];
  isLoading: boolean;
  lastUpdated: string;
}

function CertificationsSkeleton() {
  return (
    <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3" aria-busy="true">
      {[0, 1, 2].map((slot) => (
        <div
          key={slot}
          className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 animate-pulse"
        >
          <div className="h-3 w-1/3 rounded bg-[#262B31]" />
          <div className="mt-4 h-5 w-4/5 rounded bg-[#262B31]" />
          <div className="mt-2 h-3.5 w-1/2 rounded bg-[#1D2126]" />
          <div className="mt-6 h-3 w-3/4 rounded bg-[#1D2126]" />
        </div>
      ))}
    </div>
  );
}

export function Certifications({
  certifications,
  isLoading,
  lastUpdated,
}: CertificationsProps) {
  return (
    <section id="certifications" className="border-t border-[var(--border-subtle)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1180px] px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--text-secondary)]">
              Credentials
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              Certifications &amp; Training
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              Formal training completions and verified credentials across C++, Python, web development, and technical writing
              {lastUpdated ? ` (updated ${lastUpdated})` : ''}.
            </p>
          </div>

          <a
            href={PROFILE.links.linkedinCertifications}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-2.5 text-xs font-semibold text-[var(--text-primary)] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#3B424B] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
          >
            LinkedIn Certifications
            <ArrowUpRight className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
          </a>
        </div>

        {isLoading ? (
          <CertificationsSkeleton />
        ) : certifications.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-center">
            <Award className="mx-auto h-8 w-8 text-[var(--text-secondary)]" aria-hidden="true" />
            <p className="mt-3 text-sm text-[var(--text-secondary)]">
              No certification records listed yet.
            </p>
          </div>
        ) : (
          <div
            className={`mt-10 grid gap-6 ${
              certifications.length % 3 === 0
                ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                : 'grid-cols-1 md:grid-cols-2'
            }`}
          >
            {certifications.map((cert) => {
              const hasCredentialUrl = cert.credentialUrl.trim().length > 0;
              const hasCredentialId = cert.credentialId.trim().length > 0;

              return (
                <article
                  key={cert.id}
                  className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors duration-150 hover:border-[#3B424B]"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
                      <span className="font-[family-name:var(--font-mono)] tabular-nums font-medium text-[var(--text-primary)]">
                        {cert.issueDate}
                      </span>
                      {hasCredentialId && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-[family-name:var(--font-mono)] tabular-nums">
                            ID: {cert.credentialId}
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-bold leading-snug text-[var(--text-primary)]">
                      {cert.title}
                    </h3>

                    <p className="mt-1.5 text-sm font-medium text-[var(--text-secondary)]">
                      {cert.issuer}
                    </p>
                  </div>

                  <div className="mt-6 space-y-4 border-t border-[var(--border-subtle)] pt-4">
                    {cert.skills.length > 0 && (
                      <p className="text-xs font-medium text-[var(--text-secondary)]">
                        {cert.skills.join(' · ')}
                      </p>
                    )}

                    {hasCredentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#3B424B] hover:underline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
                      >
                        Verify Credential
                        <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-secondary)]" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
