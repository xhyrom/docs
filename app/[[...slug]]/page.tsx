import type { TOCItemType } from "fumadocs-core/toc";
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
} from "fumadocs-ui/layouts/docs/page";
import { createRelativeLink } from "fumadocs-ui/mdx";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { OpenAPIPage } from "@/components/api-page";
import { PixelFooter } from "@/components/pixel-footer";
import { getPageImage, source } from "@/lib/source";
import { getMDXComponents } from "@/mdx-components";

export default async function Page(props: PageProps<"/[[...slug]]">) {
  const params = await props.params;
  const page = source.getPage(params.slug ?? []);
  if (!page) notFound();

  let toc: TOCItemType[];
  let body: ReactNode;

  if ("getOpenAPIPageProps" in page.data) {
    toc = page.data.toc;
    body = <OpenAPIPage {...page.data.getOpenAPIPageProps()} />;
  } else {
    const loaded = await page.data.load();
    toc = loaded.toc;
    body = (
      <loaded.body
        components={getMDXComponents({
          // this allows you to link to other pages with relative file paths
          a: createRelativeLink(source, page),
        })}
      />
    );
  }

  return (
    <DocsPage
      key={page.url}
      toc={toc}
      full={page.data.full}
      footer={{ children: <PixelFooter /> }}
    >
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <DocsBody>{body}</DocsBody>
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(
  props: PageProps<"/[[...slug]]">,
): Promise<Metadata> {
  const params = await props.params;
  const slug = params.slug ?? [];
  const page = source.getPage(slug);
  if (!page) notFound();

  const isHome = slug.length === 0;
  const title = isHome ? "hyro docs" : page.data.title;

  return {
    title: isHome ? { absolute: title } : title,
    description: page.data.description,
    openGraph: {
      title,
      description: page.data.description,
      images: getPageImage(page).url,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: page.data.description,
      images: getPageImage(page).url,
    },
  };
}
