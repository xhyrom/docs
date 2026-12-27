import { Geist, Geist_Mono } from "next/font/google";
import { Provider } from "@/components/provider";
import "./global.css";

const sans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata = {
  metadataBase: new URL("https://docs.xhyrom.dev"),
  title: {
    default: "xhyrom docs",
    template: "%s · xhyrom docs",
  },
  description:
    "Documentation for xhyrom's Minecraft mods, developer tools, bots, websites and experiments.",
  icons: {
    icon: "/images/art/logo.svg",
  },
};

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
