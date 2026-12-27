import type { LayoutTab } from "fumadocs-ui/layouts/shared";
import { House, icons, LayoutGrid } from "lucide-react";
import { createElement } from "react";
import { Brand } from "@/components/brand";
import { categories, projects } from "@/lib/projects";

const categoryIcons = new Map(
  categories.map((category) => {
    const Icon = icons[category.icon as keyof typeof icons];
    return [category.id, Icon] as const;
  }),
);

const hubUrls = new Set([
  "/",
  ...categories.map((category) => category.href),
  "/minecraft/mods",
]);

export function projectTabs(): LayoutTab[] {
  return [
    {
      title: "Overview",
      description: "All projects by category",
      url: "/",
      urls: hubUrls,
      icon: createElement(House, { size: 16, strokeWidth: 1.8 }),
    },
    ...projects.map((project) => {
      const Icon = categoryIcons.get(project.category);
      return {
        title: project.title,
        description: project.kind ?? project.category,
        url: project.href,
        icon: Icon
          ? createElement(Icon, { size: 16, strokeWidth: 1.8 })
          : undefined,
      } satisfies LayoutTab;
    }),
  ];
}

export function baseOptions() {
  return {
    nav: {
      title: <Brand />,
      url: "/",
    },
    githubUrl: "https://github.com/xhyrom",
    themeSwitch: {
      mode: "light-dark" as const,
    },
    links: [
      {
        type: "main" as const,
        text: "All projects",
        url: "/",
        icon: createElement(LayoutGrid, { size: 16, strokeWidth: 1.8 }),
        active: "none" as const,
      },
      {
        type: "button" as const,
        text: "Modrinth",
        url: "https://modrinth.com/user/xhyrom",
      },
      {
        type: "button" as const,
        text: "CurseForge",
        url: "https://www.curseforge.com/members/xhyrom/projects",
      },
    ],
  };
}
