#!/usr/bin/env python3
"""
Convert LinkedIn data export CSV files (Positions.csv and Certifications.csv)
located in ./linkedin-export into ./portfolio-data.json.
"""

from __future__ import annotations

import csv
import datetime as dt
import json
import re
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent
EXPORT_DIR = ROOT_DIR / "linkedin-export"
POSITIONS_CSV = EXPORT_DIR / "Positions.csv"
CERTIFICATIONS_CSV = EXPORT_DIR / "Certifications.csv"
OUTPUT_JSON = ROOT_DIR / "portfolio-data.json"

MONTH_MAP = {
    "jan": 1,
    "january": 1,
    "feb": 2,
    "february": 2,
    "mar": 3,
    "march": 3,
    "apr": 4,
    "april": 4,
    "may": 5,
    "jun": 6,
    "june": 6,
    "jul": 7,
    "july": 7,
    "aug": 8,
    "august": 8,
    "sep": 9,
    "sept": 9,
    "september": 9,
    "oct": 10,
    "october": 10,
    "nov": 11,
    "november": 11,
    "dec": 12,
    "december": 12,
}


def parse_date_sort_key(date_str: str) -> tuple[int, int, int]:
    """Return a sortable (is_present, year, month) tuple for reverse chronological sorting."""
    cleaned = (date_str or "").strip()
    if not cleaned:
        return (0, 0, 0)

    lowered = cleaned.lower()
    if lowered == "present":
        return (1, 9999, 12)

    # Match "MMM YYYY" or "Month YYYY"
    match = re.match(r"^([a-zA-Z]+)\s+(\d{4})$", cleaned)
    if match:
        month = MONTH_MAP.get(match.group(1).lower(), 1)
        year = int(match.group(2))
        return (0, year, month)

    # Match "YYYY-MM" or "YYYY/MM"
    match_iso = re.match(r"^(\d{4})[-/](\d{1,2})(?:[-/]\d{1,2})?$", cleaned)
    if match_iso:
        return (0, int(match_iso.group(1)), int(match_iso.group(2)))

    # Match year only "YYYY"
    match_year = re.search(r"(\d{4})", cleaned)
    if match_year:
        return (0, int(match_year.group(1)), 1)

    return (0, 0, 0)


def split_description(raw: str) -> list[str]:
    """Split multi-line descriptions into clean bullet points."""
    if not raw:
        return []

    lines: list[str] = []
    for line in re.split(r"[\r\n]+|\|", raw):
        cleaned = re.sub(r"^[\s•\-*]+", "", line).strip()
        if cleaned:
            lines.append(cleaned)
    return lines


def read_csv_rows(path: Path) -> list[dict[str, str]]:
    """Safely read CSV rows handling UTF-8 BOM and missing files."""
    if not path.exists():
        return []

    with path.open("r", encoding="utf-8-sig", newline="") as handle:
        reader = csv.DictReader(handle)
        if not reader.fieldnames:
            return []
        rows: list[dict[str, str]] = []
        for row in reader:
            normalized = {
                (key or "").strip(): (value or "").strip()
                for key, value in row.items()
                if key is not None
            }
            if any(normalized.values()):
                rows.append(normalized)
        return rows


def infer_type(title: str) -> str:
    lowered = title.lower()
    if "intern" in lowered:
        return "Internship"
    if "project" in lowered:
        return "Project"
    return "Full-time"


def parse_positions(rows: list[dict[str, str]]) -> list[dict[str, Any]]:
    items: list[dict[str, Any]] = []
    for row in rows:
        role = row.get("Title", "")
        company = row.get("Company Name", "")
        if not role and not company:
            continue

        start_date = row.get("Started On", "")
        finished_on = row.get("Finished On", "")
        end_date = finished_on if finished_on else "Present"

        items.append(
            {
                "role": role,
                "company": company,
                "type": infer_type(role),
                "location": row.get("Location", ""),
                "startDate": start_date,
                "endDate": end_date,
                "description": split_description(row.get("Description", "")),
                "skills": [],
            }
        )

    items.sort(
        key=lambda item: (
            parse_date_sort_key(item["endDate"]),
            parse_date_sort_key(item["startDate"]),
        ),
        reverse=True,
    )

    for idx, item in enumerate(items, start=1):
        item["id"] = f"exp-{idx}"

    return items


def parse_certifications(rows: list[dict[str, str]]) -> list[dict[str, Any]]:
    items: list[dict[str, Any]] = []
    for row in rows:
        title = row.get("Name", "")
        if not title:
            continue

        issue_date = row.get("Started On", "") or row.get("Finished On", "")
        items.append(
            {
                "title": title,
                "issuer": row.get("Authority", ""),
                "issueDate": issue_date,
                "credentialId": row.get("License Number", ""),
                "credentialUrl": row.get("Url", ""),
                "skills": [],
            }
        )

    items.sort(
        key=lambda item: parse_date_sort_key(item["issueDate"]),
        reverse=True,
    )

    for idx, item in enumerate(items, start=1):
        item["id"] = f"cert-{idx}"

    return items


def main() -> None:
    positions_rows = read_csv_rows(POSITIONS_CSV)
    certifications_rows = read_csv_rows(CERTIFICATIONS_CSV)

    existing_data: dict[str, Any] = {}
    if OUTPUT_JSON.exists():
        try:
            existing_data = json.loads(OUTPUT_JSON.read_text(encoding="utf-8"))
        except json.JSONDecodeError:
            existing_data = {}

    experience = (
        parse_positions(positions_rows)
        if positions_rows
        else existing_data.get("experience", [])
    )
    certifications = (
        parse_certifications(certifications_rows)
        if certifications_rows
        else existing_data.get("certifications", [])
    )

    payload = {
        "lastUpdated": dt.date.today().isoformat(),
        "experience": experience,
        "certifications": certifications,
    }

    OUTPUT_JSON.write_text(
        json.dumps(payload, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )
    print(
        f"Updated {OUTPUT_JSON.name}: "
        f"{len(experience)} experience items, {len(certifications)} certifications."
    )


if __name__ == "__main__":
    main()
