import { writeFile, mkdir, readFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";

const DATA_DIR = path.join(process.cwd(), "data");
const LEADS_FILE = path.join(DATA_DIR, "leads.json");

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const lead = {
      ...body,
      receivedAt: new Date().toISOString(),
    };

    await mkdir(DATA_DIR, { recursive: true });

    let leads: unknown[] = [];
    try {
      const existing = await readFile(LEADS_FILE, "utf-8");
      leads = JSON.parse(existing) as unknown[];
    } catch {
      leads = [];
    }

    leads.push(lead);
    await writeFile(LEADS_FILE, JSON.stringify(leads, null, 2), "utf-8");

    console.log("[DeckLab lead]", lead.email, lead.priceRange);

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[DeckLab lead error]", error);
    return NextResponse.json({ error: "Failed to save lead" }, { status: 500 });
  }
}
