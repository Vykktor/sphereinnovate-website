"use client";

import { useActionState } from "react";
import Image from "next/image";
import { unlock, type UnlockState } from "@/app/preview/actions";

export default function PasscodeGate({
  slug,
  clientName,
}: {
  slug: string;
  clientName: string;
}) {
  const [state, formAction, pending] = useActionState<UnlockState, FormData>(
    unlock,
    {},
  );

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 bg-brand-navy px-6 text-white">
      <Image
        src="/brand/logo-horizontal.png"
        alt="SphereInnovate"
        width={1200}
        height={307}
        loading="eager"
        className="h-10 w-auto"
      />
      <form
        action={formAction}
        className="w-full max-w-sm rounded-2xl border border-white/15 bg-white/5 p-8"
      >
        <h1 className="text-xl font-bold">Private preview</h1>
        <p className="mt-2 text-sm text-white/70">
          Enter the passcode we sent you to view the {clientName} preview.
        </p>
        <input type="hidden" name="slug" value={slug} />
        <label htmlFor="passcode" className="mt-6 block text-sm text-white/80">
          Passcode
        </label>
        <input
          id="passcode"
          name="passcode"
          type="password"
          required
          autoComplete="off"
          className="mt-2 w-full rounded-lg border border-white/25 bg-brand-navy px-4 py-3 text-white outline-none focus:border-brand-cyan"
        />
        {state.error && (
          <p role="alert" className="mt-3 text-sm text-red-300">
            {state.error}
          </p>
        )}
        <button
          type="submit"
          disabled={pending}
          className="mt-6 w-full rounded-full bg-brand-cyan px-6 py-3 font-semibold text-brand-navy transition hover:brightness-110 disabled:opacity-60"
        >
          {pending ? "Checking…" : "View preview"}
        </button>
      </form>
    </main>
  );
}