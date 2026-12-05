/**
 * Groups the department heads from TeamData.ts into display departments.
 * Matching: case-insensitive "position includes keyword"; the FIRST department
 * (in DEPARTMENTS order) that matches wins, so order matters
 * (e.g. "Competitions Management Head" must hit Competitions before Event Management).
 */
import type { Member } from "./TeamData";

export type Department = { id: string; label: string; keywords: string[] };
export type DepartmentGroup = { id: string; label: string; members: Member[] };

export const DEPARTMENTS: Department[] = [
  {
    "id": "literary",
    "label": "Literary",
    "keywords": [
      "Literary Head"
    ]
  },
  {
    "id": "content-and-anchoring",
    "label": "Content and Anchoring",
    "keywords": [
      "Content and Anchoring Head"
    ]
  },
  {
    "id": "graphic-design",
    "label": "Graphic Design",
    "keywords": [
      "Graphic Design Head"
    ]
  },
  {
    "id": "logistics",
    "label": "Logistics",
    "keywords": [
      "Logistics Head"
    ]
  },
  {
    "id": "event-management",
    "label": "Event Management",
    "keywords": [
      "Event Management Head"
    ]
  },
  {
    "id": "publicity",
    "label": "Publicity",
    "keywords": [
      "Publicity Head"
    ]
  },
  {
    "id": "hospitality",
    "label": "Hospitality",
    "keywords": [
      "Hospitality Head"
    ]
  },
  {
    "id": "sponsorship",
    "label": "Sponsorship",
    "keywords": [
      "Sponsorship Head"
    ]
  },
  {
    "id": "workshop-hackathon",
    "label": "Workshop & Hackathon",
    "keywords": [
      "Workshop & Hackathon Head"
    ]
  },
  {
    "id": "media-coverage",
    "label": "Media & Coverage",
    "keywords": [
      "Media & Coverage Head"
    ]
  },
  {
    "id": "pronite",
    "label": "Pronite",
    "keywords": [
      "Pronite Head"
    ]
  },
  {
    "id": "startup-expo-investors-arena",
    "label": "Startup Expo & Investors Arena",
    "keywords": [
      "Startup Expo & Investors Arena Head"
    ]
  },
  {
    "id": "intern-job-fair",
    "label": "Intern & Job Fair",
    "keywords": [
      "Intern & Job Fair Head"
    ]
  },
  {
    "id": "web-development",
    "label": "Web Development",
    "keywords": [
      "Web Development Head"
    ]
  },
  {
    "id": "security",
    "label": "Security",
    "keywords": [
      "Security Head"
    ]
  }
];

const MORE: Department = { id: "more", label: "More Heads", keywords: [] };

export function groupHeads(heads: Member[]): DepartmentGroup[] {
  const buckets = new Map<string, Member[]>();
  const all = [...DEPARTMENTS, MORE];
  for (const d of all) buckets.set(d.id, []);

  for (const m of heads) {
    const pos = m.position.toLowerCase();
    const dept = DEPARTMENTS.find((d) => d.keywords.some((k) => pos.includes(k.toLowerCase()))) ?? MORE;
    buckets.get(dept.id)!.push(m); // unmatched → "More Heads", nobody is dropped
  }

  const groups = all
    .map((d) => ({ id: d.id, label: d.label, members: buckets.get(d.id) ?? [] }))
    .filter((g) => g.members.length > 0);

  if (process.env.NODE_ENV !== "production") {
    const total = groups.reduce((n, g) => n + g.members.length, 0);
    if (total !== heads.length) {
      console.warn(`[teamGroups] grouped ${total} heads but received ${heads.length}`);
    }
  }

  return groups;
}