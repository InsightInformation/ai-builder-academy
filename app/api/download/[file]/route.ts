import { readFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { isEnrolled, userFrom } from "@/lib/server";
import { DOWNLOADS } from "@/lib/downloads";

export async function GET(req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const item = DOWNLOADS.find((d) => d.file === file);
  if (!item) return NextResponse.json({ error: "Not found." }, { status: 404 });

  const user = await userFrom(req);
  if (!user) return NextResponse.json({ error: "Please log in." }, { status: 401 });
  if (!item.free && !(await isEnrolled(user))) return NextResponse.json({ error: "Enroll to download this file." }, { status: 403 });

  const data = await readFile(path.join(process.cwd(), "private", "materials", item.file));
  return new NextResponse(new Uint8Array(data), {
    headers: {
      "content-type": "application/zip",
      "content-disposition": `attachment; filename="${item.file}"`,
      "cache-control": "private, no-store",
    },
  });
}
