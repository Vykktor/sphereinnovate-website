import { connection } from "next/server";
import type { Metadata } from "next";
import { Suspense } from "react";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import PreviewViewer from "@/components/PreviewViewer";
import PasscodeGate from "@/components/PasscodeGate";
import { getPreview } from "@/data/previews";
import { cookieName, isValidToken } from "@/lib/preview-auth";

export const metadata: Metadata = {
  title: "Client Preview | SphereInnovate",
  robots: { index: false, follow: false },
};

type Props = { params: Promise<{ slug: string }> };

async function PreviewContent({ params }: Props) {
  await connection();
  const { slug } = await params;
  const preview = getPreview(slug);
  if (!preview) notFound();

  if (preview.passcodeEnv) {
    const jar = await cookies();
    if (!isValidToken(slug, jar.get(cookieName(slug))?.value)) {
      return <PasscodeGate slug={slug} clientName={preview.clientName} />;
    }
  }

  return (
    <PreviewViewer
      preview={{
        slug: preview.slug,
        clientName: preview.clientName,
        summary: preview.summary,
      }}
    />
  );
}

export default function PreviewPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-brand-navy p-8 text-white/70">
          Loading preview…
        </main>
      }
    >
      <PreviewContent params={params} />
    </Suspense>
  );
}