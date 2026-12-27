import { Silkscreen, Space_Grotesk } from "next/font/google";
import { Provider } from "@/components/provider";
import "./global.css";

const pixel = Silkscreen({
  subsets: ["latin"],
  variable: "--font-pixel",
  weight: ["400", "700"],
});

const body = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-body",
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
      className={`${pixel.variable} ${body.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
