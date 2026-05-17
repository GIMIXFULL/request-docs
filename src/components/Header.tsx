import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/docs/introduction" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-sm font-semibold text-white">
            SD
          </span>
          <span>
            <span className="block text-sm font-semibold text-slate-950">
              Service Desk Docs
            </span>
            <span className="hidden text-xs text-slate-500 sm:block">
              Система управления заявками
            </span>
          </span>
        </Link>
        <div className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-slate-600">
          Пользовательская документация
        </div>
      </div>
    </header>
  );
}
