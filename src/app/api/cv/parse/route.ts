import { NextResponse } from "next/server";

const BASE_URL = process.env.API_URL ?? "http://localhost:8000";

export async function POST(req: Request) {
  const body = await req.formData();
  const res = await fetch(`${BASE_URL}/api/applicants/parse-cv`, { method: "POST", body });
  if (!res.ok) return NextResponse.json({ error: "CV parse failed" }, { status: res.status });
  const data = await res.json();
  return NextResponse.json(data);
}
