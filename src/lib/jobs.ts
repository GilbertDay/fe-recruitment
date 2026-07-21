export interface Job {
  id: string;
  slug: string;
  name: string;
  department: string;
  type: string;
  salary: string | null;
  benefits: string | null;
  job_description: string;
  skills: string[];
  minimum_requirements: string[];
}

export const COMPANY = "Cita Rasa Mendunia";

const TYPE_LABEL: Record<string, string> = {
  fulltime: "Full-time",
  parttime: "Part-time",
  contract: "Kontrak",
  internship: "Magang",
  remote: "Remote",
};

export function formatType(type: string): string {
  return TYPE_LABEL[type.toLowerCase()] ?? type;
}

const BASE_URL = process.env.JOBS_API_URL ?? "http://localhost:8001";

export async function getJobs(): Promise<Job[]> {
  const res = await fetch(`${BASE_URL}/api/jobs`, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error(`Failed to fetch jobs: ${res.status}`);
  const json = await res.json();
  return json.data ?? json;
}
