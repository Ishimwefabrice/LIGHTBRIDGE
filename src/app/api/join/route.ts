import { NextResponse } from "next/server";
import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";

type JoinEntry = {
  id: string;
  name: string;
  contact: string;
  city: string;
  role: string;
  message: string;
  createdAt: string;
};

const dataDir = path.join(process.cwd(), "data");
const dataFile = path.join(dataDir, "joins.json");

async function readJoins(): Promise<JoinEntry[]> {
  try {
    const raw = await readFile(dataFile, "utf8");
    return JSON.parse(raw) as JoinEntry[];
  } catch {
    return [];
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const contact = String(body.contact || "").trim();
    const city = String(body.city || "").trim();
    const role = String(body.role || "").trim();
    const message = String(body.message || "").trim();

    if (!name || !contact || !role) {
      return NextResponse.json(
        { error: "Name, contact, and role are required." },
        { status: 400 },
      );
    }

    const entry: JoinEntry = {
      id: crypto.randomUUID(),
      name,
      contact,
      city,
      role,
      message,
      createdAt: new Date().toISOString(),
    };

    await mkdir(dataDir, { recursive: true });
    const existing = await readJoins();
    existing.unshift(entry);
    await writeFile(dataFile, JSON.stringify(existing, null, 2), "utf8");

    return NextResponse.json({ ok: true, id: entry.id });
  } catch {
    return NextResponse.json({ error: "Could not save your request." }, { status: 500 });
  }
}
