import { PixelLogo } from "@/components/pixel-art";

export function Brand() {
  return (
    <span className="pixel-brand">
      <PixelLogo size={26} />
      <span className="pixel-brand__text">xhyrom</span>
      <span className="pixel-brand__tag">docs</span>
    </span>
  );
}
