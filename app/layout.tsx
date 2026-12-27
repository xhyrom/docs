import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { Provider } from "@/components/provider";
import { WinterSnow } from "@/components/winter-snow";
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
    "Documentation for xhyrom's Minecraft mods, developer tools and ReVanced patches.",
  icons: {
    icon: "/icon.png",
  },
};

const winterScript = `try{var m=new Date().getMonth();if(m<3||m===11)document.documentElement.dataset.winter="true"}catch(e){}`;

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col">
        <Script id="winter-mode" strategy="beforeInteractive">
          {winterScript}
        </Script>
        <Provider>{children}</Provider>
        <WinterSnow />
      </body>
    </html>
  );
}
