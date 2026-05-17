import type { DocPage } from "@prisma/client";

type DocContentProps = {
  page: DocPage;
};

type Block =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] };

function parseContent(content: string): Block[] {
  const lines = content.split("\n");
  const blocks: Block[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];

  const flushParagraph = () => {
    if (paragraph.length > 0) {
      blocks.push({ type: "paragraph", text: paragraph.join(" ") });
      paragraph = [];
    }
  };

  const flushList = () => {
    if (list.length > 0) {
      blocks.push({ type: "list", items: list });
      list = [];
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }

    if (line.startsWith("## ")) {
      flushParagraph();
      flushList();
      blocks.push({ type: "heading", text: line.replace("## ", "") });
      continue;
    }

    if (line.startsWith("- ")) {
      flushParagraph();
      list.push(line.replace("- ", ""));
      continue;
    }

    flushList();
    paragraph.push(line);
  }

  flushParagraph();
  flushList();

  return blocks;
}

export function DocContent({ page }: DocContentProps) {
  const blocks = parseContent(page.content);

  return (
    <article className="mx-auto max-w-3xl">
      <div className="mb-10 border-b border-border pb-8">
        <p className="mb-3 text-sm font-medium text-slate-500">
          Документация
        </p>
        <h1 className="text-3xl font-semibold tracking-normal text-slate-950 sm:text-4xl">
          {page.title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
          {page.description}
        </p>
      </div>

      <div className="space-y-6">
        {blocks.map((block, index) => {
          if (block.type === "heading") {
            return (
              <h2
                key={`${block.text}-${index}`}
                className="pt-2 text-xl font-semibold tracking-normal text-slate-950"
              >
                {block.text}
              </h2>
            );
          }

          if (block.type === "list") {
            return (
              <ul
                key={`list-${index}`}
                className="space-y-3 rounded-lg border border-border bg-surface p-5"
              >
                {block.items.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6 text-slate-700">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            );
          }

          return (
            <p
              key={`paragraph-${index}`}
              className="text-base leading-8 text-slate-700"
            >
              {block.text}
            </p>
          );
        })}
      </div>
    </article>
  );
}
