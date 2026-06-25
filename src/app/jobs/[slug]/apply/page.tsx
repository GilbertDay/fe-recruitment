import { notFound } from "next/navigation";
import { getJobs } from "@/lib/jobs";
import { ApplyClient } from "./ApplyClient";

export default async function ApplyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const jobs = await getJobs();
  const job = jobs.find((j) => j.slug === slug);
  if (!job) notFound();

  return <ApplyClient job={job} />;
}
