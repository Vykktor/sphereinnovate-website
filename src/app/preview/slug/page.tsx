import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import PreviewViewer from "@/components/PreviewViewer";
import { getPreview } from "@/data/previews";

export const metadata: Metadata = {
  title: "Client Preview | SphereInnovate",
  robots: { index: false, follow: false },
};

type Props = { params: Promise<{ slug: string }> };

async function PreviewContent({ params }: Props) {
  const { slug } = await params;
  const preview = getPreview(slug);
  if (!preview) notFound();
  return <PreviewViewer preview={preview} />;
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