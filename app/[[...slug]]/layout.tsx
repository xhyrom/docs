import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { baseOptions, projectTabs } from "@/lib/layout.shared";
import { source } from "@/lib/source";

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <DocsLayout
      tree={source.getPageTree()}
      tabs={projectTabs()}
      {...baseOptions()}
    >
      {children}
    </DocsLayout>
  );
}
