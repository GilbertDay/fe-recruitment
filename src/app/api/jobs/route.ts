import { NextResponse } from "next/server";

const BASE_URL = process.env.API_URL ?? "http://localhost:8000";

export async function GET() {
  const res = await fetch(`${BASE_URL}/api/jobs`);
  if (!res.ok) return NextResponse.json({ error: "Failed to fetch jobs" }, { status: res.status });
  const data = await res.json();
  return NextResponse.json(data);
}
