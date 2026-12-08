import { useEffect, useState } from 'react';
import { CertificationEntry, ExperienceEntry, PortfolioJsonPayload } from '../types/portfolio';
import { mapCsvToCertifications, mapCsvToExperience } from '../utils/csvParser';

// 1. Optional Google Sheets CSV data sources (published to web as CSV/TSV)
const EXPERIENCE_SHEET_CSV_URL =
  'https://docs.google.com/spreadsheets/d/e/<YOUR_PUBLISHED_ID>/pub?gid=<EXP_GID>&single=true&output=csv';
const CERTIFICATIONS_SHEET_CSV_URL =
  'https://docs.google.com/spreadsheets/d/e/<YOUR_PUBLISHED_ID>/pub?gid=<CERT_GID>&single=true&output=csv';

// 2. Automated JSON source synced by sync_linkedin.py (local ./portfolio-data.json or GitHub Raw URL)
const PORTFOLIO_DATA_URL = './portfolio-data.json';

export const FALLBACK_PORTFOLIO_DATA: PortfolioJsonPayload = {
  lastUpdated: '2026-12-06',
  experience: [
    {
      id: 'exp-1',
      role: 'Intern',
      company: 'Steel Authority of India Limited',
      type: 'Internship',
      location: 'Salem, Tamil Nadu, India (On-site)',
      startDate: 'Dec 2026',
      endDate: 'Present',
      description: [
        'Gaining on-site industrial exposure across steel plant operations, steel making, and sheet metal processes.',
        'Applying core mechanics and electronics principles within a large-scale manufacturing environment.',
      ],
      skills: [
        'Steel',
        'Steel Making',
        'Sheet Metal',
        'Steel Plant',
        'Mechanics',
        'Electronics',
      ],
    },
    {
      id: 'exp-2',
      role: 'C++ Developer Intern',
      company: 'CODTECH IT SOLUTIONS',
      type: 'Internship',
      location: 'Hyderabad, Telangana, India',
      startDate: 'Jun 2025',
      endDate: 'Jul 2025',
      description: [
        'Applied object-oriented programming principles to design, debug, and optimize core C++ functionalities.',
        'Managed code changes and collaborative workflows using Git version control and modern development tools.',
      ],
      skills: ['C++', 'Object-Oriented Programming', 'Git', 'Debugging'],
    },
    {
      id: 'exp-3',
      role: 'Content Writing & Marketing Intern',
      company: 'Kshitiksha Foundation',
      type: 'Internship',
      location: 'Noida, Uttar Pradesh, India',
      startDate: 'May 2025',
      endDate: 'Jun 2025',
      description: [
        'Researched and authored blog articles and social media copy aligned with audience engagement goals.',
        'Enhanced SEO keywords for data-driven reach and coordinated publishing via an editorial calendar.',
      ],
      skills: ['Web Content Writing', 'SEO Optimization', 'Editorial Calendar', 'Research'],
    },
    {
      id: 'exp-4',
      role: 'C++ Developer Intern',
      company: 'Pinnacle Labs',
      type: 'Internship',
      location: 'Kolkata, West Bengal, India',
      startDate: 'May 2025',
      endDate: 'Jun 2025',
      description: [
        'Developed and optimized modular C++ features using clean Object-Oriented Programming architecture.',
        'Collaborated through GitHub repositories to deliver assigned engineering milestones on schedule.',
      ],
      skills: ['C++', 'OOP Design', 'GitHub', 'Modular Architecture'],
    },
    {
      id: 'exp-5',
      role: 'Personal Portfolio Website',
      company: 'Independent Web Build',
      type: 'Project',
      location: 'Remote',
      startDate: '2025',
      endDate: '2026',
      description: [
        'Built a responsive personal portfolio using HTML, CSS, and JavaScript to showcase education, internships, and technical skills.',
        'Published live archive and integrated direct contact pathways and external developer profiles.',
      ],
      skills: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    },
    {
      id: 'exp-6',
      role: 'GitHub & Open Source Code Repositories',
      company: 'JEEVITH007TECH',
      type: 'Project',
      location: 'Remote',
      startDate: '2024',
      endDate: 'Present',
      description: [
        'Maintained C++, Python, and Web Development repositories along with technical documentation.',
        'Practiced version-controlled software delivery and clean modular code organization.',
      ],
      skills: ['C++', 'Python', 'HTML & CSS', 'GitHub'],
    },
  ],
  certifications: [
    {
      id: 'cert-1',
      title: 'LinkedIn Verified Certifications & Credentials',
      issuer: 'LinkedIn Profile Archive',
      issueDate: '2025 – 2026',
      credentialId: '',
      credentialUrl:
        'https://www.linkedin.com/in/jeevithkumar-sundarraj-28ba48327/details/certifications/',
      skills: ['C++', 'Python', 'Web Development', 'Technical Writing'],
    },
    {
      id: 'cert-2',
      title: 'C++ Software Development Internship Completion',
      issuer: 'CODTECH IT SOLUTIONS & Pinnacle Labs',
      issueDate: 'Jul 2025',
      credentialId: '',
      credentialUrl: '',
      skills: ['C++ (OOP)', 'Software Debugging', 'Git & GitHub'],
    },
    {
      id: 'cert-3',
      title: 'Content Writing & SEO Marketing Internship',
      issuer: 'Kshitiksha Foundation',
      issueDate: 'Jun 2025',
      credentialId: '',
      credentialUrl: '',
      skills: ['Web Content Writing', 'SEO Keywords', 'Editorial Management'],
    },
  ],
};

function isSheetPlaceholder(url: string): boolean {
  return (
    !url ||
    url.includes('<YOUR_PUBLISHED_ID>') ||
    url.includes('<EXP_GID>') ||
    url.includes('<CERT_GID>')
  );
}

function isJsonPlaceholder(url: string): boolean {
  return !url || url.includes('<YOUR_GITHUB_USERNAME>') || url.includes('<YOUR_REPO>');
}

function normalizeExperience(raw: unknown, idx: number): ExperienceEntry | null {
  if (!raw || typeof raw !== 'object') return null;
  const item = raw as Record<string, unknown>;
  const role = typeof item.role === 'string' ? item.role : '';
  const company = typeof item.company === 'string' ? item.company : '';
  if (!role && !company) return null;

  const inferredType = role.toLowerCase().includes('intern') ? 'Internship' : 'Experience';
  return {
    id: typeof item.id === 'string' ? item.id : `exp-${idx + 1}`,
    role,
    company,
    type: typeof item.type === 'string' && item.type.trim() ? item.type : inferredType,
    location: typeof item.location === 'string' ? item.location : '',
    startDate: typeof item.startDate === 'string' ? item.startDate : '',
    endDate: typeof item.endDate === 'string' && item.endDate.trim() ? item.endDate : 'Present',
    description: Array.isArray(item.description)
      ? item.description.filter((d): d is string => typeof d === 'string' && d.trim().length > 0)
      : [],
    skills: Array.isArray(item.skills)
      ? item.skills.filter((s): s is string => typeof s === 'string' && s.trim().length > 0)
      : [],
  };
}

function normalizeCertification(raw: unknown, idx: number): CertificationEntry | null {
  if (!raw || typeof raw !== 'object') return null;
  const item = raw as Record<string, unknown>;
  const title = typeof item.title === 'string' ? item.title : '';
  if (!title) return null;

  return {
    id: typeof item.id === 'string' ? item.id : `cert-${idx + 1}`,
    title,
    issuer: typeof item.issuer === 'string' ? item.issuer : '',
    issueDate: typeof item.issueDate === 'string' ? item.issueDate : '',
    credentialId: typeof item.credentialId === 'string' ? item.credentialId : '',
    credentialUrl: typeof item.credentialUrl === 'string' ? item.credentialUrl : '',
    skills: Array.isArray(item.skills)
      ? item.skills.filter((s): s is string => typeof s === 'string' && s.trim().length > 0)
      : [],
  };
}

export interface UsePortfolioDataResult {
  data: PortfolioJsonPayload;
  isLoading: boolean;
  error: string | null;
  source: 'google-sheets' | 'json' | 'fallback';
}

export function usePortfolioData(): UsePortfolioDataResult {
  const [data, setData] = useState<PortfolioJsonPayload>(FALLBACK_PORTFOLIO_DATA);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [source, setSource] = useState<'google-sheets' | 'json' | 'fallback'>('fallback');

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    async function loadPortfolioData() {
      setError(null);

      // Priority 1: Public Google Sheets CSV endpoints (when configured)
      const hasSheetsConfigured =
        !isSheetPlaceholder(EXPERIENCE_SHEET_CSV_URL) &&
        !isSheetPlaceholder(CERTIFICATIONS_SHEET_CSV_URL);

      if (hasSheetsConfigured) {
        try {
          const timestamp = Date.now();
          const expSep = EXPERIENCE_SHEET_CSV_URL.includes('?') ? '&' : '?';
          const certSep = CERTIFICATIONS_SHEET_CSV_URL.includes('?') ? '&' : '?';

          const [expRes, certRes] = await Promise.all([
            fetch(`${EXPERIENCE_SHEET_CSV_URL}${expSep}t=${timestamp}`, {
              cache: 'no-store',
              signal: controller.signal,
            }),
            fetch(`${CERTIFICATIONS_SHEET_CSV_URL}${certSep}t=${timestamp}`, {
              cache: 'no-store',
              signal: controller.signal,
            }),
          ]);

          if (!expRes.ok || !certRes.ok) {
            throw new Error('Google Sheets CSV response was not OK');
          }

          const [expCsv, certCsv] = await Promise.all([expRes.text(), certRes.text()]);
          const parsedExperience = mapCsvToExperience(expCsv);
          const parsedCertifications = mapCsvToCertifications(certCsv);

          if (active && (parsedExperience.length > 0 || parsedCertifications.length > 0)) {
            setData({
              lastUpdated: new Date().toISOString().slice(0, 10),
              experience:
                parsedExperience.length > 0
                  ? parsedExperience
                  : FALLBACK_PORTFOLIO_DATA.experience,
              certifications:
                parsedCertifications.length > 0
                  ? parsedCertifications
                  : FALLBACK_PORTFOLIO_DATA.certifications,
            });
            setSource('google-sheets');
            setIsLoading(false);
            return;
          }
        } catch (err) {
          if (controller.signal.aborted || !active) return;
          const msg = err instanceof Error ? err.message : 'Unable to fetch Google Sheets CSV';
          setError(msg);
        }
      }

      // Priority 2: ./portfolio-data.json (or GitHub Raw URL) generated by sync_linkedin.py
      if (!isJsonPlaceholder(PORTFOLIO_DATA_URL)) {
        try {
          const sep = PORTFOLIO_DATA_URL.includes('?') ? '&' : '?';
          const response = await fetch(`${PORTFOLIO_DATA_URL}${sep}v=${Date.now()}`, {
            method: 'GET',
            cache: 'no-store',
            signal: controller.signal,
          });

          if (!response.ok) {
            throw new Error(`HTTP ${response.status} while loading portfolio-data.json`);
          }

          const contentType = response.headers.get('content-type') || '';
          if (contentType && !contentType.includes('application/json') && !contentType.includes('text/plain')) {
            throw new Error('Invalid content-type for portfolio-data.json');
          }

          const parsed = (await response.json()) as Partial<PortfolioJsonPayload>;
          const normalizedExperience = Array.isArray(parsed.experience)
            ? parsed.experience
                .map((item, idx) => normalizeExperience(item, idx))
                .filter((item): item is ExperienceEntry => item !== null)
            : [];
          const normalizedCertifications = Array.isArray(parsed.certifications)
            ? parsed.certifications
                .map((item, idx) => normalizeCertification(item, idx))
                .filter((item): item is CertificationEntry => item !== null)
            : [];

          if (active) {
            setData({
              lastUpdated:
                typeof parsed.lastUpdated === 'string'
                  ? parsed.lastUpdated
                  : FALLBACK_PORTFOLIO_DATA.lastUpdated,
              experience:
                normalizedExperience.length > 0
                  ? normalizedExperience
                  : FALLBACK_PORTFOLIO_DATA.experience,
              certifications:
                normalizedCertifications.length > 0
                  ? normalizedCertifications
                  : FALLBACK_PORTFOLIO_DATA.certifications,
            });
            setSource('json');
            setIsLoading(false);
            return;
          }
        } catch (err) {
          if (controller.signal.aborted || !active) return;
          const msg = err instanceof Error ? err.message : 'Unable to fetch portfolio-data.json';
          setError(msg);
        }
      }

      // Priority 3: Local fallback data
      if (active) {
        setData(FALLBACK_PORTFOLIO_DATA);
        setSource('fallback');
        setIsLoading(false);
      }
    }

    loadPortfolioData();

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  return { data, isLoading, error, source };
}
