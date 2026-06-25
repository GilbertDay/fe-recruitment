"use client";

import { createContext, useContext } from "react";
import type { Job } from "@/lib/jobs";

const JobsContext = createContext<Job[]>([]);

export function JobsProvider({
  children,
  initialJobs,
}: {
  children: React.ReactNode;
  initialJobs: Job[];
}) {
  return <JobsContext.Provider value={initialJobs}>{children}</JobsContext.Provider>;
}

export function useJobs(): Job[] {
  return useContext(JobsContext);
}

export function useJob(slug: string): Job | undefined {
  return useContext(JobsContext).find((j) => j.slug === slug);
}
