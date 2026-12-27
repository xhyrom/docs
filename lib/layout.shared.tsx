import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import { Brand } from "@/components/brand";

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <Brand />,
      url: "/",
    },
    githubUrl: "https://github.com/xhyrom",
    themeSwitch: {
      mode: "light-dark",
    },
    links: [
      {
        type: "button",
        text: "Modrinth",
        url: "https://modrinth.com/user/xhyrom",
      },
      {
        type: "button",
        text: "CurseForge",
        url: "https://www.curseforge.com/members/xhyrom/projects",
      },
    ],
  };
}
