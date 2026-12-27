import * as Twoslash from "fumadocs-twoslash/ui";
import { Step, Steps } from "fumadocs-ui/components/steps";
import defaultMdxComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";
import { DocNote } from "@/components/doc-note";
import { Figure, Gallery } from "@/components/gallery";
import { PixelDivider } from "@/components/pixel-art";
import { PixelTip } from "@/components/pixel-tip";
import { ProjectCard, ProjectGrid } from "@/components/project-card";
import { ProjectHero } from "@/components/project-hero";

export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...defaultMdxComponents,
    ...Twoslash,
    Step,
    Steps,
    Figure,
    Gallery,
    ProjectCard,
    ProjectGrid,
    ProjectHero,
    PixelDivider,
    PixelTip,
    DocNote,
    ...components,
  };
}
