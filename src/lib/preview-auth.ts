import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import type { Preview } from "@/data/previews";

export const SESSION_SECONDS = 60 * 60 * 8; // access lasts 8 hours

export const cookieName = (slug: string) => `preview_${slug}`;

function secret() {
  const s = process.env.PREVIEW_SECRET;
  if (!s) throw new Error("PREVIEW_SECRET is not set. Add it to .env.local");
  return s;
}

function sign(value: string) {
  return createHmac("sha256", secret()).update(value).digest("hex");
}

export function signToken(slug: string) {
  const expires = Date.now() + SESSION_SECONDS * 1000;
  return `${expires}.${sign(`${slug}.${expires}`)}`;
}

export function isValidToken(slug: string, token: string | undefined) {
  if (!token) return false;
  const [expires, signature] = token.split(".");
  if (!expires || !signature || !(Number(expires) > Date.now())) return false;
  const expected = Buffer.from(sign(`${slug}.${expires}`));
  const given = Buffer.from(signature);
  return given.length === expected.length && timingSafeEqual(given, expected);
}

export function passcodeMatches(input: string, preview: Preview) {
  if (!preview.passcodeEnv) return false;
  const expected = process.env[preview.passcodeEnv];
  if (!expected) return false;
  const a = createHash("sha256").update(input).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}