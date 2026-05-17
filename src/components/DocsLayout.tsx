import type { ReactNode } from "react";
import type { DocPage } from "@prisma/client";
import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";

type DocsLayoutProps = {
  children: ReactNode;
  pages: Pick<DocPage, "slug" | "title" | "description">[];
};

export function DocsLayout({ children, pages }: DocsLayoutProps) {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header />
      <div className="mx-auto flex max-w-7xl flex-col lg:flex-row">
        <Sidebar pages={pages} />
        <main className="min-w-0 flex-1 px-4 py-8 sm:px-6 lg:px-12 lg:py-12">
          {children}
        </main>
      </div>
    </div>
  );
}
