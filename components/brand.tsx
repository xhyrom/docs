export function Brand() {
  return (
    <span className="brand">
      <img
        src="/images/art/blob.png"
        alt=""
        width={34}
        height={34}
        className="brand__avatar brand__avatar--summer"
      />
      <img
        src="/images/art/blob-winter.png"
        alt=""
        width={34}
        height={34}
        className="brand__avatar brand__avatar--winter"
      />
      <span className="brand__name">xhyrom</span>
      <span className="brand__tag">docs</span>
    </span>
  );
}
