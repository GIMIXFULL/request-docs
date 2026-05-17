"use client";

import type { DocPage } from "@prisma/client";
import Link from "next/link";
import { usePathname } from "next/navigation";

type SidebarProps = {
  pages: Pick<DocPage, "slug" | "title" | "description">[];
};

export function Sidebar({ pages }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="border-b border-border bg-white lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:w-72 lg:shrink-0 lg:overflow-y-auto lg:border-b-0 lg:border-r">
      <nav className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-4 sm:px-6 lg:block lg:px-6 lg:py-8">
        <p className="hidden px-3 pb-3 text-xs font-semibold uppercase tracking-normal text-slate-400 lg:block">
          Разделы
        </p>
        {pages.map((page) => {
          const href = `/docs/${page.slug}`;
          const isActive = pathname === href;

          return (
            <Link
              key={page.slug}
              href={href}
              className={[
                "block min-w-48 rounded-lg px-3 py-2.5 text-sm transition lg:min-w-0",
                isActive
                  ? "bg-slate-900 text-white shadow-subtle"
                  : "text-slate-700 hover:bg-slate-100 hover:text-slate-950",
              ].join(" ")}
            >
              <span className="block font-medium">{page.title}</span>
              <span
                className={[
                  "mt-1 hidden text-xs leading-5 lg:block",
                  isActive ? "text-slate-200" : "text-slate-500",
                ].join(" ")}
              >
                {page.description}
              </span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
