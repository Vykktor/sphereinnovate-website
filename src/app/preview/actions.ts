"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getPreview } from "@/data/previews";
import {
  cookieName,
  passcodeMatches,
  signToken,
  SESSION_SECONDS,
} from "@/lib/preview-auth";

export type UnlockState = { error?: string };

export async function unlock(
  _prev: UnlockState,
  formData: FormData,
): Promise<UnlockState> {
  const slug = String(formData.get("slug") ?? "");
  const code = String(formData.get("passcode") ?? "");
  const preview = getPreview(slug);

  if (!preview || !passcodeMatches(code, preview)) {
    return { error: "That passcode isn't right. Please try again." };
  }

  const jar = await cookies();
  jar.set(cookieName(slug), signToken(slug), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_SECONDS,
  });

  redirect(`/preview/${slug}`);
}