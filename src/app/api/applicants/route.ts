import { NextResponse } from "next/server";

const BASE_URL = process.env.API_URL ?? "http://localhost:8000";

export async function POST(req: Request) {
  const body = await req.json();
  const res = await fetch(`${BASE_URL}/api/applicants`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const errBody = await res.text();
    console.error("[applicants] backend error", res.status, errBody);
    return NextResponse.json({ error: errBody }, { status: res.status });
  }
  const data = await res.json();
  return NextResponse.json(data);
}
