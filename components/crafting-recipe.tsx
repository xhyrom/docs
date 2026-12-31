import {
  type CraftingItem,
  type CraftingItemKey,
  type CraftingRecipeDefinition,
  type CraftingRecipeId,
  craftingRecipes,
  minecraftItems,
} from "@/lib/minecraft-recipes";

const GRID_SLOTS = [
  [30, 17],
  [48, 17],
  [66, 17],
  [30, 35],
  [48, 35],
  [66, 35],
  [30, 53],
  [48, 53],
  [66, 53],
] as const;

const RESULT_SLOT = [124, 35] as const;
const ICON_SIZE = 16;
const SLOT_INSET = 1;

function ItemImage({
  item,
  x,
  y,
  size = ICON_SIZE,
}: {
  item: CraftingItem;
  x: number;
  y: number;
  size?: number;
}) {
  return (
    <g>
      <title>{item.name}</title>
      <image
        href={item.icon}
        x={x}
        y={y}
        width={size}
        height={size}
        preserveAspectRatio="xMidYMid meet"
        style={{ imageRendering: "pixelated" }}
      />
    </g>
  );
}

function ingredientCounts(pattern: CraftingRecipeDefinition["pattern"]) {
  const order: CraftingItemKey[] = [];
  const counts = new Map<CraftingItemKey, number>();

  for (const key of pattern) {
    if (!key) continue;
    if (!counts.has(key)) order.push(key);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }

  return order.map((key) => ({
    key,
    count: counts.get(key) ?? 0,
    item: minecraftItems[key],
  }));
}

export function CraftingRecipe({
  recipe,
  caption,
}: {
  recipe: CraftingRecipeId;
  caption?: string;
}) {
  const definition: CraftingRecipeDefinition = craftingRecipes[recipe];
  const result = minecraftItems[definition.result];
  const resultCount = definition.resultCount ?? 1;
  const ingredients = ingredientCounts(definition.pattern);
  const ingredientLabel = ingredients
    .map(({ count, item }) => `${count} ${item.name}`)
    .join(", ");
  const label = `Crafting recipe for ${definition.title}: ${ingredientLabel}`;

  return (
    <figure className="mc-recipe">
      <div className="mc-recipe__panel">
        <svg
          className="mc-recipe__canvas"
          viewBox="0 0 176 80"
          role="img"
          aria-label={label}
          shapeRendering="crispEdges"
        >
          <image
            href="/images/minecraft/gui/crafting_table.png"
            x="0"
            y="0"
            width="256"
            height="256"
          />
          {definition.pattern.map((key, index) => {
            if (!key) return null;
            const [slotX, slotY] = GRID_SLOTS[index];
            return (
              <ItemImage
                key={`${key}-${slotX}-${slotY}`}
                item={minecraftItems[key]}
                x={slotX + SLOT_INSET}
                y={slotY + SLOT_INSET}
              />
            );
          })}
          <ItemImage
            item={result}
            x={RESULT_SLOT[0] + SLOT_INSET}
            y={RESULT_SLOT[1] + SLOT_INSET}
          />
          {resultCount > 1 && (
            <text
              x={RESULT_SLOT[0] + 17}
              y={RESULT_SLOT[1] + 17}
              textAnchor="end"
              className="mc-recipe__count"
            >
              {resultCount}
            </text>
          )}
        </svg>
      </div>
      <figcaption className="mc-recipe__caption">
        <strong>{definition.title}</strong>
        {caption ? (
          <>
            <span className="mc-recipe__sep" aria-hidden="true">
              {" · "}
            </span>
            <span>{caption}</span>
          </>
        ) : null}
        <span className="mc-recipe__sep" aria-hidden="true">
          {" · "}
        </span>
        <span>{ingredientLabel}</span>
      </figcaption>
    </figure>
  );
}
