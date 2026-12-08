export type ExperienceType = 'Internship' | 'Full-time' | 'Project' | 'Competition' | string;

export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  type: ExperienceType;
  location: string;
  startDate: string;
  endDate: string;
  description: string[];
  skills: string[];
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId: string;
  credentialUrl: string;
  skills: string[];
}

export interface PortfolioJsonPayload {
  lastUpdated: string;
  experience: ExperienceEntry[];
  certifications: CertificationEntry[];
}
