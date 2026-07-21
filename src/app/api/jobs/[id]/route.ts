import { NextResponse } from "next/server";

const BASE_URL = process.env.JOBS_API_URL ?? "http://localhost:8001";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const res = await fetch(`${BASE_URL}/api/jobs/${id}`);
  if (res.status === 404) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (!res.ok) return NextResponse.json({ error: "Failed to fetch job" }, { status: res.status });
  const data = await res.json();
  return NextResponse.json(data);
}
