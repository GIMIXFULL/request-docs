import { redirect } from "next/navigation";
import { getFirstDocPage } from "@/lib/docs";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const firstPage = await getFirstDocPage();

  redirect(firstPage ? `/docs/${firstPage.slug}` : "/docs/introduction");
}
