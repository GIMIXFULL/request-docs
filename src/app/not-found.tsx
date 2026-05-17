import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-6">
      <div className="max-w-md text-center">
        <p className="text-sm font-medium text-slate-500">404</p>
        <h1 className="mt-3 text-2xl font-semibold text-slate-950">
          Раздел не найден
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Возможно, страница была удалена или адрес указан с ошибкой.
        </p>
        <Link
          href="/docs/introduction"
          className="mt-6 inline-flex rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
        >
          Вернуться к документации
        </Link>
      </div>
    </main>
  );
}
