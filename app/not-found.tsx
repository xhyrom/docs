import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <div className="not-found__card">
        <img
          src="/images/art/blob.png"
          alt="Confused Hyro blob"
          width={96}
          height={96}
          className="not-found__avatar not-found__avatar--summer"
        />
        <img
          src="/images/art/blob-santa-bucket.webp"
          alt="Hyro blob in a winter pixel chimney bucket"
          width={96}
          height={96}
          className="not-found__avatar not-found__avatar--winter"
        />
        <p className="not-found__code">404</p>
        <h1>This page isn&apos;t here</h1>
        <p>
          The link may be old, or the page may have moved when the docs were
          cleaned up. Pick a shelf and keep browsing.
        </p>
        <div className="not-found__actions">
          <Link href="/" className="pixel-btn pixel-btn--primary">
            Overview
          </Link>
          <Link href="/minecraft/mods" className="pixel-btn">
            Minecraft mods
          </Link>
          <Link href="/tools" className="pixel-btn">
            Developer tools
          </Link>
          <Link href="/android/revanced-patches" className="pixel-btn">
            ReVanced patches
          </Link>
        </div>
      </div>
    </main>
  );
}
