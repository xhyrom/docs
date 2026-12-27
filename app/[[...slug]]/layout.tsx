import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { PixelFooter } from "@/components/pixel-footer";
import { WinterBanner } from "@/components/winter-banner";
import { baseOptions, projectTabs } from "@/lib/layout.shared";
import { source } from "@/lib/source";

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <>
      <DocsLayout
        tree={source.getPageTree()}
        tabs={projectTabs()}
        sidebar={{ banner: <WinterBanner /> }}
        {...baseOptions()}
      >
        {children}
      </DocsLayout>
      <PixelFooter />
    </>
  );
}
