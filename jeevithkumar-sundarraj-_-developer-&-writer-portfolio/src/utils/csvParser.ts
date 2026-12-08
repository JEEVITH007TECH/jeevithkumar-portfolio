import { CertificationEntry, ExperienceEntry } from '../types/portfolio';

/**
 * Dependency-free RFC-4180 compliant CSV / TSV parser.
 * Handles quoted cells, embedded commas, escaped quotes (""),
 * multiline cells, UTF-8 BOM, and empty cells.
 */
export function parseDelimitedTable(rawText: string): Record<string, string>[] {
  const text = rawText.replace(/^\uFEFF/, '');
  if (!text.trim()) return [];

  // Detect delimiter from first line outside quotes (TSV vs CSV)
  const firstNewline = text.search(/\r?\n/);
  const headerSample = firstNewline === -1 ? text : text.slice(0, firstNewline);
  const commaCount = (headerSample.match(/,/g) || []).length;
  const tabCount = (headerSample.match(/\t/g) || []).length;
  const delimiter = tabCount > commaCount ? '\t' : ',';

  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentCell = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const nextChar = text[i + 1];

    if (inQuotes) {
      if (char === '"' && nextChar === '"') {
        currentCell += '"';
        i++;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        currentCell += char;
      }
      continue;
    }

    if (char === '"') {
      inQuotes = true;
    } else if (char === delimiter) {
      currentRow.push(currentCell.trim());
      currentCell = '';
    } else if (char === '\r' || char === '\n') {
      if (char === '\r' && nextChar === '\n') {
        i++;
      }
      currentRow.push(currentCell.trim());
      if (currentRow.some((cell) => cell.length > 0)) {
        rows.push(currentRow);
      }
      currentRow = [];
      currentCell = '';
    } else {
      currentCell += char;
    }
  }

  // Push trailing cell / row
  if (currentCell.length > 0 || currentRow.length > 0) {
    currentRow.push(currentCell.trim());
    if (currentRow.some((cell) => cell.length > 0)) {
      rows.push(currentRow);
    }
  }

  if (rows.length < 2) return [];

  const headers = rows[0].map((h) => h.trim().toLowerCase());
  const records: Record<string, string>[] = [];

  for (let r = 1; r < rows.length; r++) {
    const row = rows[r];
    const record: Record<string, string> = {};
    let hasValue = false;

    for (let c = 0; c < headers.length; c++) {
      const key = headers[c];
      if (!key) continue;
      const val = (row[c] ?? '').trim();
      if (val) hasValue = true;
      record[key] = val;
    }

    if (hasValue) {
      records.push(record);
    }
  }

  return records;
}

function splitBullets(raw: string): string[] {
  if (!raw) return [];
  return raw
    .split(/\||\r?\n/)
    .map((line) => line.replace(/^[\s•\-*]+/, '').trim())
    .filter(Boolean);
}

function splitSkills(raw: string): string[] {
  if (!raw) return [];
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

export function mapCsvToExperience(csvText: string): ExperienceEntry[] {
  const rows = parseDelimitedTable(csvText);
  const items: ExperienceEntry[] = [];

  rows.forEach((row, index) => {
    const role = row['role'] || row['title'] || '';
    const company = row['company'] || row['organization'] || '';
    if (!role && !company) return;

    const endDate = row['enddate'] || row['end date'] || 'Present';
    const type =
      row['type'] ||
      (role.toLowerCase().includes('intern') ? 'Internship' : 'Experience');

    items.push({
      id: row['id'] || `sheet-exp-${index + 1}`,
      role,
      company,
      type,
      location: row['location'] || '',
      startDate: row['startdate'] || row['start date'] || '',
      endDate: endDate || 'Present',
      description: splitBullets(row['description'] || ''),
      skills: splitSkills(row['skills'] || ''),
    });
  });

  return items;
}

export function mapCsvToCertifications(csvText: string): CertificationEntry[] {
  const rows = parseDelimitedTable(csvText);
  const items: CertificationEntry[] = [];

  rows.forEach((row, index) => {
    const title = row['title'] || row['name'] || '';
    if (!title) return;

    items.push({
      id: row['id'] || `sheet-cert-${index + 1}`,
      title,
      issuer: row['issuer'] || row['authority'] || '',
      issueDate: row['issuedate'] || row['issue date'] || '',
      credentialId: row['credentialid'] || row['credential id'] || '',
      credentialUrl: row['credentialurl'] || row['credential url'] || '',
      skills: splitSkills(row['skills'] || ''),
    });
  });

  return items;
}
