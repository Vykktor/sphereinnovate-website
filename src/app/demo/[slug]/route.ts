import { connection, type NextRequest } from "next/server";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { getPreview } from "@/data/previews";
import { cookieName, isValidToken } from "@/lib/preview-auth";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  await connection();
  const { slug } = await params;

  const preview = getPreview(slug);
  if (!preview) return new Response("Not found", { status: 404 });

  if (
    preview.passcodeEnv &&
    !isValidToken(slug, request.cookies.get(cookieName(slug))?.value)
  ) {
    return new Response("Passcode required", { status: 401 });
  }

  const html = await readFile(
    path.join(process.cwd(), "demos", preview.file),
    "utf8",
  );

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}