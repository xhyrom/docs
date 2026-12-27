export interface GalleryItem {
  src: string;
  alt: string;
  caption?: string;
}

export function Gallery({
  items,
  columns = 2,
}: {
  items: GalleryItem[];
  columns?: 2 | 3;
}) {
  return (
    <div className={`pixel-gallery pixel-gallery--${columns}`}>
      {items.map((item) => (
        <figure key={item.src} className="pixel-figure">
          <div className="pixel-figure__frame">
            <img src={item.src} alt={item.alt} loading="lazy" />
          </div>
          {item.caption && <figcaption>{item.caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
}

export function Figure({
  src,
  alt,
  caption,
  width,
}: {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
}) {
  return (
    <figure className="pixel-figure pixel-figure--single">
      <div className="pixel-figure__frame">
        <img src={src} alt={alt} loading="lazy" width={width} />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
