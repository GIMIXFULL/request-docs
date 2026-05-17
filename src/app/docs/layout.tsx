import type { ReactNode } from "react";
import { DocsLayout } from "@/components/DocsLayout";
import { getDocPages } from "@/lib/docs";

export const dynamic = "force-dynamic";

export default async function Layout({ children }: { children: ReactNode }) {
  const pages = await getDocPages();

  return <DocsLayout pages={pages}>{children}</DocsLayout>;
}
