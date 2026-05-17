import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocContent } from "@/components/DocContent";
import { getDocPageBySlug } from "@/lib/docs";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = await getDocPageBySlug(slug);

  if (!page) {
    return {
      title: "Раздел не найден",
    };
  }

  return {
    title: `${page.title} | Service Desk Docs`,
    description: page.description,
  };
}

export default async function DocsPage({ params }: PageProps) {
  const { slug } = await params;
  const page = await getDocPageBySlug(slug);

  if (!page) {
    notFound();
  }

  return <DocContent page={page} />;
}
