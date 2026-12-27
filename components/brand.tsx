import { PixelLogo } from "@/components/pixel-art";

export function Brand() {
  return (
    <span className="brand">
      <PixelLogo size={24} />
      <span className="brand__name">xhyrom</span>
      <span className="brand__tag">docs</span>
    </span>
  );
}
