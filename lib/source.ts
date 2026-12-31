import { type InferPageType, loader } from "fumadocs-core/source";
import { pageSchema } from "fumadocs-core/source/schema";
import { defineDocs } from "fumadocs-mdx/macro";
import { icons } from "lucide-react";
import { createElement } from "react";
import { openapi } from "@/lib/openapi";

export const docs = defineDocs({
  dir: "content/docs",
  docs: {
    schema: pageSchema,
  },
});

// See https://fumadocs.dev/docs/headless/source-api for more info
export const source = loader(
  {
    docs: docs.toFumadocsSource(),
    openapi: await openapi.staticSource({
      baseDir: "tools/sniff",
      per: "file",
      name: () => "api",
    }),
  },
  {
    baseUrl: "/",
    plugins: [openapi.loaderPlugin()],
    icon(icon) {
      if (!icon) {
        return;
      }

      if (icon in icons)
        return createElement(icons[icon as keyof typeof icons]);
    },
  },
);

export function getPageImage(page: InferPageType<typeof source>) {
  const segments = [...page.slugs, "image.png"];

  return {
    segments,
    url: `/og/${segments.join("/")}`,
  };
}

export async function getLLMText(page: InferPageType<typeof source>) {
  if ("getSchema" in page.data) {
    const { bundled } = page.data.getSchema();

    return `# ${page.data.title}

${page.data.description ?? ""}

\`\`\`json
${JSON.stringify(bundled, null, 2)}
\`\`\``;
  }

  const processed = await page.data.getText("processed");

  return `# ${page.data.title}

${processed}`;
}
