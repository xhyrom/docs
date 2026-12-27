import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { DocsBuddy } from "@/components/docs-buddy";
import { baseOptions } from "@/lib/layout.shared";
import { source } from "@/lib/source";

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <DocsLayout
      tree={source.getPageTree()}
      {...baseOptions()}
      sidebar={{ banner: <DocsBuddy /> }}
    >
      {children}
    </DocsLayout>
  );
}
