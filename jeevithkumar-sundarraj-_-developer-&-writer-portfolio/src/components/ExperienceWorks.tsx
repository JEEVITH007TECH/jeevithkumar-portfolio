import { ArrowUpRight, Briefcase, Code2, Cpu, Factory, PenTool, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import heroMechatronicsImg from '../assets/images/hero-workspace.jpg';
import roleCppDeveloperImg from '../assets/images/cpp-dev.jpg';
import roleSailPlantImg from '../assets/images/sail-plant.jpg';
import workCppEngineeringImg from '../assets/images/systems-hardware.jpg';
import workEditorialWritingImg from '../assets/images/editorial-desk.jpg';
import workWebPortfolioImg from '../assets/images/web-build.jpg';
import { PROFILE } from '../data/portfolioData';
import { ExperienceEntry } from '../types/portfolio';

type FilterType = 'all' | 'internship' | 'project';

interface RoleMediaSpec {
  src: string;
  alt: string;
  roleLabel: string;
  fallbackIcon: 'factory' | 'code' | 'writing' | 'web' | 'cpu';
}

function getRoleMedia(item: ExperienceEntry): RoleMediaSpec {
  const haystack = `${item.role} ${item.company} ${item.type} ${item.skills.join(' ')}`.toLowerCase();

  if (
    haystack.includes('steel') ||
    haystack.includes('sail') ||
    haystack.includes('sheet metal') ||
    haystack.includes('plant')
  ) {
    return {
      src: roleSailPlantImg,
      alt: `${item.role} at ${item.company} — industrial steel plant environment`,
      roleLabel: 'Industrial & Mechatronics',
      fallbackIcon: 'factory',
    };
  }

  if (
    haystack.includes('content') ||
    haystack.includes('writing') ||
    haystack.includes('marketing') ||
    haystack.includes('seo') ||
    haystack.includes('editorial')
  ) {
    return {
      src: workEditorialWritingImg,
      alt: `${item.role} at ${item.company} — technical and editorial writing workspace`,
      roleLabel: 'Content & Technical Writing',
      fallbackIcon: 'writing',
    };
  }

  if (haystack.includes('pinnacle') || haystack.includes('embedded') || haystack.includes('mechatronics')) {
    return {
      src: workCppEngineeringImg,
      alt: `${item.role} at ${item.company} — modular systems and hardware engineering`,
      roleLabel: 'Modular C++ Systems',
      fallbackIcon: 'cpu',
    };
  }

  if (
    haystack.includes('c++') ||
    haystack.includes('python') ||
    haystack.includes('software') ||
    haystack.includes('developer')
  ) {
    return {
      src: roleCppDeveloperImg,
      alt: `${item.role} at ${item.company} — software engineering dual-monitor setup`,
      roleLabel: 'Software Engineering',
      fallbackIcon: 'code',
    };
  }

  if (
    haystack.includes('portfolio') ||
    haystack.includes('web') ||
    haystack.includes('front-end') ||
    haystack.includes('html')
  ) {
    return {
      src: workWebPortfolioImg,
      alt: `${item.role} — responsive web design showcase`,
      roleLabel: 'Web Development',
      fallbackIcon: 'web',
    };
  }

  return {
    src: heroMechatronicsImg,
    alt: `${item.role} at ${item.company}`,
    roleLabel: item.type,
    fallbackIcon: 'cpu',
  };
}

function RoleFallbackIcon({ kind }: { kind: RoleMediaSpec['fallbackIcon'] }) {
  switch (kind) {
    case 'factory':
      return <Factory className="h-9 w-9 text-[var(--text-secondary)]" aria-hidden="true" />;
    case 'writing':
      return <PenTool className="h-9 w-9 text-[var(--text-secondary)]" aria-hidden="true" />;
    case 'code':
    case 'web':
      return <Code2 className="h-9 w-9 text-[var(--text-secondary)]" aria-hidden="true" />;
    default:
      return <Cpu className="h-9 w-9 text-[var(--text-secondary)]" aria-hidden="true" />;
  }
}

function RoleImageCard({ item }: { item: ExperienceEntry }) {
  const [imgFailed, setImgFailed] = useState(false);
  const media = getRoleMedia(item);

  return (
    <div className="relative h-52 w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)]">
      {!imgFailed ? (
        <img
          src={media.src}
          alt={media.alt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 bg-[var(--bg-base)] p-4 text-center">
          <RoleFallbackIcon kind={media.fallbackIcon} />
          <p className="text-xs font-medium text-[var(--text-secondary)]">{media.roleLabel}</p>
        </div>
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E1012]/85 via-transparent to-transparent"
      />
      <p className="absolute bottom-3 left-3.5 text-xs font-medium text-[var(--text-primary)]">
        {media.roleLabel}
      </p>
    </div>
  );
}

function ExperienceSkeleton() {
  return (
    <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3" aria-busy="true">
      {[0, 1, 2].map((slot) => (
        <div
          key={slot}
          className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 animate-pulse"
        >
          <div className="h-52 w-full rounded-xl bg-[#1D2126]" />
          <div className="mt-5 h-3 w-2/3 rounded bg-[#262B31]" />
          <div className="mt-3 h-5 w-4/5 rounded bg-[#262B31]" />
          <div className="mt-4 space-y-2">
            <div className="h-3 w-full rounded bg-[#1D2126]" />
            <div className="h-3 w-5/6 rounded bg-[#1D2126]" />
          </div>
          <div className="mt-6 h-3 w-1/2 rounded bg-[#1D2126]" />
        </div>
      ))}
    </div>
  );
}

interface ExperienceWorksProps {
  experience: ExperienceEntry[];
  isLoading: boolean;
}

export function ExperienceWorks({
  experience,
  isLoading,
}: ExperienceWorksProps) {
  const [filter, setFilter] = useState<FilterType>('all');
  const [selectedItem, setSelectedItem] = useState<ExperienceEntry | null>(null);

  const filteredItems = experience.filter((item) => {
    if (filter === 'all') return true;
    const normalizedType = item.type.toLowerCase();
    if (filter === 'internship') return normalizedType === 'internship';
    return normalizedType !== 'internship';
  });

  useEffect(() => {
    if (!selectedItem) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedItem]);

  return (
    <section id="work" className="border-t border-[var(--border-subtle)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1180px] px-6">
        {/* Section Header + Filter Controls */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--text-secondary)]">
              Experience &amp; Works
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              Internships, Code &amp; Web Builds
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div
              role="group"
              aria-label="Filter experience and works"
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1"
            >
              {[
                { key: 'all', label: 'All Works' },
                { key: 'internship', label: 'Internships' },
                { key: 'project', label: 'Projects & Code' },
              ].map((tab) => {
                const active = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setFilter(tab.key as FilterType)}
                    className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[var(--accent)] ${
                      active
                        ? 'bg-[var(--accent)] text-[#0E1012] font-semibold'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-4 text-xs font-medium">
              <a
                href={PROFILE.links.linkedinExperience}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline whitespace-nowrap shrink-0"
              >
                LinkedIn Experience
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline whitespace-nowrap shrink-0"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {isLoading ? (
          <ExperienceSkeleton />
        ) : filteredItems.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-center">
            <Briefcase className="mx-auto h-8 w-8 text-[var(--text-secondary)]" aria-hidden="true" />
            <p className="mt-3 text-sm text-[var(--text-secondary)]">
              No experience entries found for this filter.
            </p>
          </div>
        ) : (
          <div
            className={`mt-10 grid gap-6 ${
              filteredItems.length % 3 === 0
                ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                : 'grid-cols-1 md:grid-cols-2'
            }`}
          >
            {filteredItems.map((item, idx) => {
              const displayIndex = String(idx + 1).padStart(2, '0');
              return (
                <article
                  key={item.id}
                  className="group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors duration-150 hover:border-[#3B424B]"
                >
                  <div>
                    <RoleImageCard item={item} />

                    <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
                      <span className="font-[family-name:var(--font-mono)] tabular-nums font-medium text-[var(--text-primary)]">
                        {displayIndex}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.type}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-[family-name:var(--font-mono)] tabular-nums">
                        {item.startDate} – {item.endDate}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-[family-name:var(--font-display)] text-xl font-bold text-[var(--text-primary)]">
                      {item.role} — {item.company}
                    </h3>

                    <p className="mt-1 text-xs text-[var(--text-secondary)]">{item.location}</p>

                    <ul className="mt-3.5 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.description.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--text-secondary)]"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 space-y-4 border-t border-[var(--border-subtle)] pt-4">
                    {item.skills.length > 0 && (
                      <p className="text-xs font-medium text-[var(--text-secondary)]">
                        {item.skills.join(' · ')}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setSelectedItem(item)}
                        className="inline-flex min-h-[40px] items-center text-xs font-semibold text-[var(--text-primary)] hover:underline whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
                      >
                        Read Details
                      </button>

                      <a
                        href={
                          item.type.toLowerCase() === 'project'
                            ? item.company.toLowerCase().includes('jeevith007tech')
                              ? PROFILE.links.github
                              : PROFILE.links.previousPortfolio
                            : PROFILE.links.linkedinExperience
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] hover:underline whitespace-nowrap shrink-0"
                      >
                        {item.type.toLowerCase() === 'project'
                          ? item.company.toLowerCase().includes('jeevith007tech')
                            ? 'Explore GitHub'
                            : 'Live Archive'
                          : 'View Experience'}
                        <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-secondary)]" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="work-modal-title"
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1012]/90 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8"
          >
            <button
              type="button"
              aria-label="Close modal"
              onClick={() => setSelectedItem(null)}
              className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-primary)] hover:border-[#3B424B] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)] pr-12">
              <span className="font-medium text-[var(--text-primary)]">{selectedItem.type}</span>
              <span aria-hidden="true">·</span>
              <span className="font-[family-name:var(--font-mono)] tabular-nums">
                {selectedItem.startDate} – {selectedItem.endDate}
              </span>
            </div>

            <h3
              id="work-modal-title"
              className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--text-primary)] pr-10"
            >
              {selectedItem.role}
            </h3>
            <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
              {selectedItem.company} · {selectedItem.location}
            </p>

            <div className="mt-6">
              <RoleImageCard item={selectedItem} />
            </div>

            <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
              <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                Key Highlights &amp; Deliverables
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm text-[var(--text-primary)]">
                {selectedItem.description.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--text-secondary)]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-5">
              <p className="text-xs text-[var(--text-secondary)]">
                {selectedItem.skills.join(' · ')}
              </p>

              <a
                href={
                  selectedItem.type.toLowerCase() === 'project'
                    ? selectedItem.company.toLowerCase().includes('jeevith007tech')
                      ? PROFILE.links.github
                      : PROFILE.links.previousPortfolio
                    : PROFILE.links.linkedinExperience
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[#0E1012] whitespace-nowrap shrink-0 hover:bg-[#D17D1A]"
              >
                {selectedItem.type.toLowerCase() === 'project'
                  ? selectedItem.company.toLowerCase().includes('jeevith007tech')
                    ? 'Explore GitHub'
                    : 'Live Archive'
                  : 'View on LinkedIn'}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
