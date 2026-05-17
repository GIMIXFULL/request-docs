import { prisma } from "@/lib/prisma";

export async function getDocPages() {
  return prisma.docPage.findMany({
    orderBy: {
      order: "asc",
    },
  });
}

export async function getFirstDocPage() {
  return prisma.docPage.findFirst({
    orderBy: {
      order: "asc",
    },
  });
}

export async function getDocPageBySlug(slug: string) {
  return prisma.docPage.findUnique({
    where: {
      slug,
    },
  });
}
